import 'dotenv/config';
import express, { type Request, type Response, type NextFunction } from 'express';
import crypto from 'node:crypto';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import nodemailer from 'nodemailer';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

const ALLOWED_CATEGORIES = new Set([
  'Papeterie',
  'Fournitures de bureau',
  'Matériel informatique',
  "Consommables d'impression",
  'Demande générale',
]);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[0-9+\s().-]{8,22}$/;

// Simple in-memory rate limiter (per IP, sliding window of 15 minutes)
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 10;
const requestHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (requestHits.get(ip) ?? []).filter((ts) => ts > windowStart);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  requestHits.set(ip, recent);
  return false;
}

// Cleanup stale entries periodically without blocking process exit
const cleanupTimer = setInterval(() => {
  const windowStart = Date.now() - RATE_LIMIT_WINDOW_MS;
  for (const [ip, timestamps] of requestHits.entries()) {
    const active = timestamps.filter((ts) => ts > windowStart);
    if (active.length === 0) {
      requestHits.delete(ip);
    } else {
      requestHits.set(ip, active);
    }
  }
}, 5 * 60 * 1000);
cleanupTimer.unref();

function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\r/g, '').trim().slice(0, maxLength);
}

function cleanSingleLine(value: unknown, maxLength: number): string {
  return cleanText(value, maxLength).replace(/[\n\t]+/g, ' ');
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

type MailProvider = 'smtp' | 'resend' | 'webhook';

interface MailConfigStatus {
  configured: boolean;
  provider: MailProvider | null;
  reason:
    | 'READY'
    | 'NO_PROVIDER_SELECTED'
    | 'INVALID_PROVIDER'
    | 'MISSING_REQUIRED_VARS'
    | 'INVALID_WEBHOOK_URL';
  missingVars: string[];
}

function isPrivateOrLocalHostname(hostname: string): boolean {
  const normalized = hostname.toLowerCase().trim();
  if (
    normalized === 'localhost' ||
    normalized === '127.0.0.1' ||
    normalized === '::1' ||
    normalized === '0.0.0.0' ||
    normalized.endsWith('.local') ||
    normalized.endsWith('.internal')
  ) {
    return true;
  }

  const ipVersion = net.isIP(normalized);
  if (ipVersion === 4) {
    const parts = normalized.split('.').map(Number);
    if (parts[0] === 10) return true;
    if (parts[0] === 127) return true;
    if (parts[0] === 169 && parts[1] === 254) return true;
    if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) return true;
    if (parts[0] === 192 && parts[1] === 168) return true;
    if (parts[0] === 0) return true;
  } else if (ipVersion === 6) {
    if (
      normalized === '::1' ||
      normalized.startsWith('fc') ||
      normalized.startsWith('fd') ||
      normalized.startsWith('fe80:')
    ) {
      return true;
    }
  }
  return false;
}

function getValidatedWebhookUrl(): URL | null {
  const raw = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    if (isPrivateOrLocalHostname(parsed.hostname)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function getRequiredVarsForProvider(provider: MailProvider): string[] {
  switch (provider) {
    case 'smtp':
      return ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS', 'CONTACT_TO_EMAIL'];
    case 'resend':
      return ['RESEND_API_KEY', 'CONTACT_TO_EMAIL'];
    case 'webhook':
      return ['CONTACT_WEBHOOK_URL'];
  }
}

function resolveMailConfig(): MailConfigStatus {
  const rawProvider = process.env.CONTACT_PROVIDER?.trim().toLowerCase() ?? '';
  if (!rawProvider) {
    return {
      configured: false,
      provider: null,
      reason: 'NO_PROVIDER_SELECTED',
      missingVars: [],
    };
  }

  if (
    rawProvider !== 'smtp' &&
    rawProvider !== 'resend' &&
    rawProvider !== 'webhook'
  ) {
    return {
      configured: false,
      provider: null,
      reason: 'INVALID_PROVIDER',
      missingVars: [],
    };
  }

  const requiredVars = getRequiredVarsForProvider(rawProvider);
  const missingVars = requiredVars.filter(
    (name) => !process.env[name]?.trim()
  );

  if (missingVars.length > 0) {
    return {
      configured: false,
      provider: rawProvider,
      reason: 'MISSING_REQUIRED_VARS',
      missingVars,
    };
  }

  if (rawProvider === 'webhook' && !getValidatedWebhookUrl()) {
    return {
      configured: false,
      provider: rawProvider,
      reason: 'INVALID_WEBHOOK_URL',
      missingVars: [],
    };
  }

  return {
    configured: true,
    provider: rawProvider,
    reason: 'READY',
    missingVars: [],
  };
}

function logMailConfigStatus(status: MailConfigStatus): void {
  if (status.configured && status.provider) {
    console.log(`[NOVAWARE] Contact delivery active: ${status.provider}`);
    return;
  }
  if (status.reason === 'NO_PROVIDER_SELECTED') {
    console.log(
      '[NOVAWARE] Contact delivery unconfigured: set CONTACT_PROVIDER to "smtp", "resend", or "webhook".'
    );
    return;
  }
  if (status.reason === 'INVALID_PROVIDER') {
    console.warn(
      '[NOVAWARE] Invalid CONTACT_PROVIDER value. Allowed values: "smtp", "resend", "webhook".'
    );
    return;
  }
  if (status.reason === 'INVALID_WEBHOOK_URL') {
    console.warn(
      '[NOVAWARE] CONTACT_WEBHOOK_URL must be a valid public http(s) URL.'
    );
    return;
  }
  console.warn(
    `[NOVAWARE] Contact delivery "${status.provider}" is incomplete. Missing required variable(s): ${status.missingVars.join(', ')}`
  );
}

interface SubmissionPayload {
  kind: 'contact' | 'catalogue';
  referenceId: string;
  fullName: string;
  company: string;
  email: string;
  phone: string;
  category: string;
  message: string;
  submittedAt: string;
}

function formatPlainBody(data: SubmissionPayload): string {
  const lines = [
    `Référence : ${data.referenceId}`,
    `Type : ${data.kind === 'catalogue' ? 'Demande de catalogue' : 'Demande de devis / contact'}`,
    `Date : ${data.submittedAt}`,
    '',
    `Nom et prénom : ${data.fullName}`,
    `Entreprise : ${data.company}`,
    `Adresse e-mail : ${data.email}`,
    `Téléphone : ${data.phone}`,
    `Catégorie : ${data.category}`,
    '',
    'Message :',
    data.message || '(Aucun message complémentaire)',
  ];
  return lines.join('\n');
}

function formatHtmlBody(data: SubmissionPayload): string {
  const title =
    data.kind === 'catalogue'
      ? 'Nouvelle demande de catalogue'
      : 'Nouvelle demande de devis';
  return `
    <div style="font-family: Arial, sans-serif; color: #0B1F3A; line-height: 1.5; max-width: 600px;">
      <h2 style="color: #1455A3; margin-bottom: 12px;">NOVAWARE — ${escapeHtml(title)}</h2>
      <p style="font-size: 13px; color: #486581; margin-top: 0;">Référence : ${escapeHtml(data.referenceId)} · ${escapeHtml(data.submittedAt)}</p>
      <table style="width: 100%; border-collapse: collapse; margin: 16px 0;">
        <tr><td style="padding: 8px 0; border-bottom: 1px solid #E2E8F0; font-weight: bold; width: 170px;">Nom et prénom</td><td style="padding: 8px 0; border-bottom: 1px solid #E2E8F0;">${escapeHtml(data.fullName)}</td></tr>
        <tr><td style="padding: 8px 0; border-bottom: 1px solid #E2E8F0; font-weight: bold;">Entreprise</td><td style="padding: 8px 0; border-bottom: 1px solid #E2E8F0;">${escapeHtml(data.company)}</td></tr>
        <tr><td style="padding: 8px 0; border-bottom: 1px solid #E2E8F0; font-weight: bold;">E-mail</td><td style="padding: 8px 0; border-bottom: 1px solid #E2E8F0;">${escapeHtml(data.email)}</td></tr>
        <tr><td style="padding: 8px 0; border-bottom: 1px solid #E2E8F0; font-weight: bold;">Téléphone</td><td style="padding: 8px 0; border-bottom: 1px solid #E2E8F0;">${escapeHtml(data.phone)}</td></tr>
        <tr><td style="padding: 8px 0; border-bottom: 1px solid #E2E8F0; font-weight: bold;">Catégorie</td><td style="padding: 8px 0; border-bottom: 1px solid #E2E8F0;">${escapeHtml(data.category)}</td></tr>
      </table>
      <p style="font-weight: bold; margin-bottom: 6px;">Message :</p>
      <p style="background: #F5F7FA; padding: 12px; border-radius: 6px; white-space: pre-wrap;">${escapeHtml(data.message || '(Aucun message complémentaire)')}</p>
    </div>
  `.trim();
}

async function deliverSubmission(
  provider: MailProvider,
  payload: SubmissionPayload
): Promise<void> {
  const subject =
    payload.kind === 'catalogue'
      ? `[NOVAWARE] Demande de catalogue — ${payload.company}`
      : `[NOVAWARE] Demande de devis (${payload.category}) — ${payload.company}`;

  if (provider === 'smtp') {
    const port = Number(process.env.SMTP_PORT) || 587;
    const secure = process.env.SMTP_SECURE === 'true' || port === 465;
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST!.trim(),
      port,
      secure,
      auth: {
        user: process.env.SMTP_USER!.trim(),
        pass: process.env.SMTP_PASS!,
      },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });

    const fromAddress =
      process.env.CONTACT_FROM_EMAIL?.trim() || process.env.SMTP_USER!.trim();
    const info = await transporter.sendMail({
      from: `NOVAWARE Site Web <${fromAddress}>`,
      to: process.env.CONTACT_TO_EMAIL!.trim(),
      replyTo: payload.email,
      subject,
      text: formatPlainBody(payload),
      html: formatHtmlBody(payload),
    });

    if (!info.accepted || info.accepted.length === 0) {
      throw new Error('SMTP server did not accept recipient.');
    }
    return;
  }

  if (provider === 'resend') {
    const apiKey = process.env.RESEND_API_KEY!.trim();
    const fromAddress =
      process.env.CONTACT_FROM_EMAIL?.trim() || 'onboarding@resend.dev';
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [process.env.CONTACT_TO_EMAIL!.trim()],
        reply_to: payload.email,
        subject,
        text: formatPlainBody(payload),
        html: formatHtmlBody(payload),
      }),
      signal: AbortSignal.timeout(12000),
    });

    if (!response.ok) {
      throw new Error(`Resend API error: HTTP ${response.status}`);
    }
    return;
  }

  // Webhook delivery (SSRF-validated URL)
  const webhookUrl = getValidatedWebhookUrl();
  if (!webhookUrl) {
    throw new Error('Invalid webhook URL.');
  }

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'User-Agent': 'NOVAWARE-WebForm/1.0',
  };
  const webhookSecret = process.env.CONTACT_WEBHOOK_SECRET?.trim();
  if (webhookSecret) {
    headers['X-Novaware-Secret'] = webhookSecret;
  }

  const response = await fetch(webhookUrl.toString(), {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(12000),
  });

  if (!response.ok) {
    throw new Error(`Webhook error: HTTP ${response.status}`);
  }
}

interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
  data?: Omit<SubmissionPayload, 'kind' | 'referenceId' | 'submittedAt'>;
}

function validateSubmission(
  body: unknown,
  kind: 'contact' | 'catalogue'
): ValidationResult {
  const errors: Record<string, string> = {};
  const record =
    body && typeof body === 'object' ? (body as Record<string, unknown>) : {};

  // Honeypot anti-spam check
  const website = cleanSingleLine(record.website, 200);
  if (website.length > 0) {
    return {
      valid: false,
      errors: { form: 'La soumission a été bloquée par la vérification anti-spam.' },
    };
  }

  const fullName = cleanSingleLine(record.fullName, 120);
  const company = cleanSingleLine(record.company, 150);
  const email = cleanSingleLine(record.email, 160);
  const phone = cleanSingleLine(record.phone, 40);
  const category = cleanSingleLine(
    record.category || 'Demande générale',
    80
  );
  const message = cleanText(record.message, 2500);

  if (fullName.length < 2) {
    errors.fullName = 'Veuillez saisir votre nom et prénom (minimum 2 caractères).';
  }
  if (company.length < 2) {
    errors.company = "Veuillez saisir le nom de votre entreprise ou organisation.";
  }
  if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Veuillez saisir une adresse e-mail professionnelle valide.';
  }
  if (!PHONE_PATTERN.test(phone)) {
    errors.phone = 'Veuillez saisir un numéro de téléphone valide.';
  }
  if (!ALLOWED_CATEGORIES.has(category)) {
    errors.category = 'Veuillez sélectionner une catégorie valide.';
  }
  if (kind === 'contact' && message.length < 10) {
    errors.message =
      'Veuillez décrire brièvement votre besoin (minimum 10 caractères).';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    data: { fullName, company, email, phone, category, message },
  };
}

function handleSubmission(kind: 'contact' | 'catalogue') {
  return async (req: Request, res: Response) => {
    const clientIp =
      (req.headers['x-forwarded-for'] as string | undefined)
        ?.split(',')[0]
        ?.trim() ||
      req.socket.remoteAddress ||
      'unknown';

    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        code: 'RATE_LIMITED',
        message:
          'Trop de demandes envoyées récemment. Veuillez patienter quelques minutes avant de réessayer.',
      });
      return;
    }

    const validation = validateSubmission(req.body, kind);
    if (!validation.valid || !validation.data) {
      res.status(400).json({
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Certains champs du formulaire sont incomplets ou invalides.',
        errors: validation.errors,
      });
      return;
    }

    const mailConfig = resolveMailConfig();
    if (!mailConfig.configured || !mailConfig.provider) {
      res.status(503).json({
        ok: false,
        code: 'DELIVERY_NOT_CONFIGURED',
        message:
          "Le service d'envoi e-mail n'est pas encore configuré sur le serveur. Aucune demande n'a été transmise.",
      });
      return;
    }
    const provider = mailConfig.provider;

    const referenceId = `NW-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
    const payload: SubmissionPayload = {
      kind,
      referenceId,
      submittedAt: new Date().toISOString(),
      ...validation.data,
    };

    try {
      await deliverSubmission(provider, payload);
      res.status(200).json({
        ok: true,
        referenceId,
        message:
          kind === 'catalogue'
            ? 'Votre demande de catalogue a bien été transmise à notre équipe.'
            : 'Votre demande a bien été transmise à notre équipe. Nous vous répondrons dans les meilleurs délais.',
      });
    } catch (error) {
      console.error(
        `[NOVAWARE] Form delivery failed (${kind}, provider=${provider}):`,
        error instanceof Error ? error.message : 'Unknown error'
      );
      res.status(502).json({
        ok: false,
        code: 'DELIVERY_FAILED',
        message:
          "La transmission n'a pas pu aboutir en raison d'une erreur serveur. Aucune confirmation n'est enregistrée. Veuillez réessayer ou utiliser nos coordonnées directes.",
      });
    }
  };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '32kb' }));

  // Minimal security headers suitable for iframe preview
  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.get('/api/config-status', (_req: Request, res: Response) => {
    const mailConfig = resolveMailConfig();
    res.json({
      mailConfigured: mailConfig.configured,
      provider: mailConfig.provider,
    });
  });

  app.post('/api/contact', handleSubmission('contact'));
  app.post('/api/catalogue', handleSubmission('catalogue'));

  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ ok: false, message: 'Endpoint introuvable.' });
  });

  if (!IS_PRODUCTION) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[NOVAWARE] Server ready on http://localhost:${PORT}`);
    logMailConfigStatus(resolveMailConfig());
  });
}

startServer().catch((error) => {
  console.error('[NOVAWARE] Fatal startup error:', error);
  process.exit(1);
});
