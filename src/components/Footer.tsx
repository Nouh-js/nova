import { Mail, MapPin, Phone } from 'lucide-react';
import {
  SITE_CONFIG,
  buildMailtoHref,
  buildTelHref,
} from '../config/siteConfig';
import { BrandLogo } from './BrandLogo';

const FOOTER_LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'À propos', href: '#a-propos' },
  { label: 'Services', href: '#services' },
  { label: 'Produits', href: '#produits' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Footer() {
  const { phone, email, city } = SITE_CONFIG.contact;
  const telHref = buildTelHref(phone);
  const mailtoHref = buildMailtoHref(email);

  return (
    <footer className="bg-[#0B1F3A] text-[#E2E8F0]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#accueil"
              aria-label="NOVAWARE — Retour en haut"
              className="inline-flex items-center"
            >
              <BrandLogo variant="dark" />
            </a>
            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-[#94A3B8]">
              NOVAWARE accompagne les professionnels dans leurs besoins en
              fournitures de bureau, papeterie et solutions informatiques.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-[14px] font-semibold text-white">
              Liens rapides
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[14px] text-[#94A3B8] transition-colors hover:text-[#FFC928]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-[14px] font-semibold text-white">
              Coordonnées
            </h3>
            <ul className="mt-4 space-y-3 text-[14px] text-[#94A3B8]">
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#FFC928]"
                  aria-hidden="true"
                />
                {phone && telHref ? (
                  <a
                    href={telHref}
                    className="transition-colors hover:text-white"
                  >
                    {phone}
                  </a>
                ) : (
                  <span>Téléphone à renseigner</span>
                )}
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-[#FFC928]"
                  aria-hidden="true"
                />
                {email && mailtoHref ? (
                  <a
                    href={mailtoHref}
                    className="break-all transition-colors hover:text-white"
                  >
                    {email}
                  </a>
                ) : (
                  <span>E-mail à renseigner</span>
                )}
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin
                  className="h-4 w-4 shrink-0 text-[#FFC928]"
                  aria-hidden="true"
                />
                <span>{city || 'Maroc'}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 text-xs text-[#94A3B8] sm:flex-row sm:items-center">
          <p>© NOVAWARE. Tous droits réservés.</p>
          <p>Fournitures de bureau · Papeterie · Solutions informatiques</p>
        </div>
      </div>
    </footer>
  );
}
