import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  Layers,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  Send,
  ShieldAlert,
  User,
} from 'lucide-react';
import {
  FORM_CATEGORIES,
  type FormCategory,
} from '../config/siteConfig';

interface QuoteFormProps {
  mode?: 'contact' | 'catalogue';
  initialCategory?: FormCategory;
  idPrefix?: string;
  onSuccess?: () => void;
}

interface FormValues {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  category: FormCategory;
  message: string;
  website: string; // honeypot
}

interface ApiResponseBody {
  ok?: boolean;
  code?: string;
  referenceId?: string;
  message?: string;
  errors?: Record<string, string>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[0-9+\s().-]{8,22}$/;

export function QuoteForm({
  mode = 'contact',
  initialCategory = 'Demande générale',
  idPrefix = 'contact',
  onSuccess,
}: QuoteFormProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    category: initialCategory,
    message: '',
    website: '',
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverState, setServerState] = useState<{
    type: 'idle' | 'success' | 'error' | 'unconfigured';
    message?: string;
    referenceId?: string;
  }>({ type: 'idle' });

  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      category: initialCategory,
    }));
  }, [initialCategory]);

  function validateClient(data: FormValues): Record<string, string> {
    const errors: Record<string, string> = {};
    if (data.fullName.trim().length < 2) {
      errors.fullName = 'Veuillez saisir votre nom et prénom.';
    }
    if (data.company.trim().length < 2) {
      errors.company = "Veuillez indiquer le nom de votre entreprise ou organisation.";
    }
    if (!EMAIL_PATTERN.test(data.email.trim())) {
      errors.email = 'Veuillez saisir une adresse e-mail valide.';
    }
    if (!PHONE_PATTERN.test(data.phone.trim())) {
      errors.phone = 'Veuillez saisir un numéro de téléphone valide.';
    }
    if (mode === 'contact' && data.message.trim().length < 10) {
      errors.message =
        'Veuillez préciser votre besoin (au moins 10 caractères).';
    }
    return errors;
  }

  function updateField<K extends keyof FormValues>(
    field: K,
    value: FormValues[K]
  ) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (serverState.type !== 'idle' && serverState.type !== 'success') {
      setServerState({ type: 'idle' });
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const errors = validateClient(values);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setServerState({
        type: 'error',
        message: 'Veuillez corriger les champs signalés avant de renvoyer votre demande.',
      });
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    setServerState({ type: 'idle' });

    const endpoint = mode === 'catalogue' ? '/api/catalogue' : '/api/contact';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      let payload: ApiResponseBody = {};
      try {
        payload = (await response.json()) as ApiResponseBody;
      } catch {
        payload = {};
      }

      if (response.ok && payload.ok === true && payload.referenceId) {
        setServerState({
          type: 'success',
          message:
            payload.message ||
            'Votre demande a bien été transmise à notre équipe.',
          referenceId: payload.referenceId,
        });
        setValues({
          fullName: '',
          company: '',
          email: '',
          phone: '',
          category: initialCategory,
          message: '',
          website: '',
        });
        onSuccess?.();
        return;
      }

      if (payload.errors) {
        setFieldErrors(payload.errors);
      }

      if (response.status === 503 || payload.code === 'DELIVERY_NOT_CONFIGURED') {
        setServerState({
          type: 'unconfigured',
          message:
            payload.message ||
            "Le service d'envoi e-mail n'est pas encore configuré sur le serveur. Aucune demande n'a été transmise.",
        });
        return;
      }

      setServerState({
        type: 'error',
        message:
          payload.message ||
          "La transmission n'a pas abouti. Veuillez vérifier vos informations ou réessayer ultérieurement.",
      });
    } catch {
      setServerState({
        type: 'error',
        message:
          'Impossible de joindre le serveur pour transmettre votre demande. Aucun envoi n’a été confirmé.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  if (serverState.type === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-[#C6DFD1] bg-[#F2FBF6] p-8 text-[#0B1F3A]"
      >
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#1E6F4E] text-white">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="font-display text-xl font-bold text-[#0B1F3A]">
          {mode === 'catalogue'
            ? 'Demande de catalogue transmise'
            : 'Demande bien reçue'}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#475569]">
          {serverState.message}
        </p>
        {serverState.referenceId ? (
          <p className="mt-4 text-xs font-medium text-[#64748B] tabular-nums">
            Référence de suivi :{' '}
            <span className="font-semibold text-[#0B1F3A]">
              {serverState.referenceId}
            </span>
          </p>
        ) : null}
        <button
          type="button"
          onClick={() => setServerState({ type: 'idle' })}
          className="mt-6 inline-flex items-center justify-center rounded-xl border border-[#0B1F3A]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:bg-[#F7F9FC] whitespace-nowrap"
        >
          Envoyer une autre demande
        </button>
      </div>
    );
  }

  const inputBase =
    'w-full rounded-xl border bg-[#F7F9FC]/60 pl-10 pr-4 py-3 text-[14px] text-[#0B1F3A] placeholder:text-[#94A3B8] transition-all duration-200 focus:border-[#1455A3] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1455A3]/10';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={submitting}
      className="space-y-5"
    >
      {/* Hidden honeypot anti-spam field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${idPrefix}-website`}>Site web</label>
        <input
          id={`${idPrefix}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => updateField('website', e.target.value)}
        />
      </div>

      {serverState.type === 'unconfigured' ? (
        <div
          role="alert"
          className="flex gap-3 rounded-xl border border-[#E6C25A] bg-[#FFFBEB] p-4 text-sm text-[#5C4404]"
        >
          <ShieldAlert
            className="mt-0.5 h-5 w-5 shrink-0 text-[#B7791F]"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <p className="font-semibold text-[#0B1F3A]">
              Envoi indisponible — service non configuré
            </p>
            <p className="leading-relaxed text-[#4A3B12]">
              {serverState.message} Veuillez réessayer ultérieurement ou
              contacter directement notre équipe commerciale.
            </p>
          </div>
        </div>
      ) : null}

      {serverState.type === 'error' && serverState.message ? (
        <div
          role="alert"
          className="flex gap-3 rounded-xl border border-[#E5B8B8] bg-[#FDF3F3] p-4 text-sm text-[#7A2020]"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p className="leading-relaxed">{serverState.message}</p>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${idPrefix}-fullName`}
            className="block text-[13px] font-semibold text-[#0B1F3A]"
          >
            Nom et prénom <span className="text-[#1455A3]">*</span>
          </label>
          <div className="relative mt-1.5">
            <User
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]"
              aria-hidden="true"
            />
            <input
              id={`${idPrefix}-fullName`}
              name="fullName"
              type="text"
              required
              autoComplete="name"
              placeholder="Ex. Karim Benali"
              value={values.fullName}
              aria-invalid={Boolean(fieldErrors.fullName)}
              aria-describedby={
                fieldErrors.fullName ? `${idPrefix}-fullName-error` : undefined
              }
              onChange={(e) => updateField('fullName', e.target.value)}
              className={`${inputBase} ${
                fieldErrors.fullName ? 'border-[#C53030]' : 'border-[#E2E8F0]'
              }`}
            />
          </div>
          {fieldErrors.fullName ? (
            <p
              id={`${idPrefix}-fullName-error`}
              className="mt-1.5 text-xs font-medium text-[#B91C1C]"
            >
              {fieldErrors.fullName}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-company`}
            className="block text-[13px] font-semibold text-[#0B1F3A]"
          >
            Nom de l&apos;entreprise <span className="text-[#1455A3]">*</span>
          </label>
          <div className="relative mt-1.5">
            <Building2
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]"
              aria-hidden="true"
            />
            <input
              id={`${idPrefix}-company`}
              name="company"
              type="text"
              required
              autoComplete="organization"
              placeholder="Raison sociale ou organisation"
              value={values.company}
              aria-invalid={Boolean(fieldErrors.company)}
              aria-describedby={
                fieldErrors.company ? `${idPrefix}-company-error` : undefined
              }
              onChange={(e) => updateField('company', e.target.value)}
              className={`${inputBase} ${
                fieldErrors.company ? 'border-[#C53030]' : 'border-[#E2E8F0]'
              }`}
            />
          </div>
          {fieldErrors.company ? (
            <p
              id={`${idPrefix}-company-error`}
              className="mt-1.5 text-xs font-medium text-[#B91C1C]"
            >
              {fieldErrors.company}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${idPrefix}-email`}
            className="block text-[13px] font-semibold text-[#0B1F3A]"
          >
            Adresse e-mail <span className="text-[#1455A3]">*</span>
          </label>
          <div className="relative mt-1.5">
            <Mail
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]"
              aria-hidden="true"
            />
            <input
              id={`${idPrefix}-email`}
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="nom@entreprise.ma"
              value={values.email}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={
                fieldErrors.email ? `${idPrefix}-email-error` : undefined
              }
              onChange={(e) => updateField('email', e.target.value)}
              className={`${inputBase} ${
                fieldErrors.email ? 'border-[#C53030]' : 'border-[#E2E8F0]'
              }`}
            />
          </div>
          {fieldErrors.email ? (
            <p
              id={`${idPrefix}-email-error`}
              className="mt-1.5 text-xs font-medium text-[#B91C1C]"
            >
              {fieldErrors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-phone`}
            className="block text-[13px] font-semibold text-[#0B1F3A]"
          >
            Téléphone <span className="text-[#1455A3]">*</span>
          </label>
          <div className="relative mt-1.5">
            <Phone
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]"
              aria-hidden="true"
            />
            <input
              id={`${idPrefix}-phone`}
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder="+212 6 XX XX XX XX"
              value={values.phone}
              aria-invalid={Boolean(fieldErrors.phone)}
              aria-describedby={
                fieldErrors.phone ? `${idPrefix}-phone-error` : undefined
              }
              onChange={(e) => updateField('phone', e.target.value)}
              className={`${inputBase} ${
                fieldErrors.phone ? 'border-[#C53030]' : 'border-[#E2E8F0]'
              }`}
            />
          </div>
          {fieldErrors.phone ? (
            <p
              id={`${idPrefix}-phone-error`}
              className="mt-1.5 text-xs font-medium text-[#B91C1C]"
            >
              {fieldErrors.phone}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-category`}
          className="block text-[13px] font-semibold text-[#0B1F3A]"
        >
          Catégorie de besoin <span className="text-[#1455A3]">*</span>
        </label>
        <div className="relative mt-1.5">
          <Layers
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]"
            aria-hidden="true"
          />
          <select
            id={`${idPrefix}-category`}
            name="category"
            value={values.category}
            onChange={(e) =>
              updateField('category', e.target.value as FormCategory)
            }
            className={`${inputBase} border-[#E2E8F0] pr-8`}
          >
            {FORM_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-message`}
          className="block text-[13px] font-semibold text-[#0B1F3A]"
        >
          {mode === 'catalogue'
            ? 'Précisions complémentaires (optionnel)'
            : 'Message'}{' '}
          {mode === 'contact' ? (
            <span className="text-[#1455A3]">*</span>
          ) : null}
        </label>
        <div className="relative mt-1.5">
          <MessageSquare
            className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#94A3B8]"
            aria-hidden="true"
          />
          <textarea
            id={`${idPrefix}-message`}
            name="message"
            rows={mode === 'catalogue' ? 3 : 4}
            required={mode === 'contact'}
            placeholder={
              mode === 'catalogue'
                ? 'Indiquez les familles de produits qui vous intéressent...'
                : 'Décrivez les produits souhaités, les quantités estimées et vos éventuelles contraintes.'
            }
            value={values.message}
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={
              fieldErrors.message ? `${idPrefix}-message-error` : undefined
            }
            onChange={(e) => updateField('message', e.target.value)}
            className={`${inputBase} resize-y ${
              fieldErrors.message ? 'border-[#C53030]' : 'border-[#E2E8F0]'
            }`}
          />
        </div>
        {fieldErrors.message ? (
          <p
            id={`${idPrefix}-message-error`}
            className="mt-1.5 text-xs font-medium text-[#B91C1C]"
          >
            {fieldErrors.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-[#FFC928] px-7 py-3 text-[14px] font-semibold text-[#0B1F3A] shadow-[0_6px_18px_rgba(255,201,40,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F2BA16] hover:shadow-[0_10px_24px_rgba(255,201,40,0.36)] disabled:cursor-not-allowed disabled:opacity-70 whitespace-nowrap"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Envoi en cours...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              {mode === 'catalogue'
                ? 'Recevoir le catalogue'
                : 'Envoyer ma demande'}
            </>
          )}
        </button>
        <p className="text-xs text-[#64748B]">
          Les champs marqués <span className="text-[#1455A3]">*</span> sont obligatoires.
        </p>
      </div>
    </form>
  );
}
