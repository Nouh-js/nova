import {
  ArrowRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  SITE_CONFIG,
  buildMailtoHref,
  buildTelHref,
  buildWhatsAppHref,
  type FormCategory,
} from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';
import { QuoteForm } from './QuoteForm';

interface CtaAndContactSectionProps {
  selectedCategory: FormCategory;
  onRequestQuote: () => void;
}

export function CtaAndContactSection({
  selectedCategory,
  onRequestQuote,
}: CtaAndContactSectionProps) {
  const { phone, email, city, whatsapp } = SITE_CONFIG.contact;
  const telHref = buildTelHref(phone);
  const mailtoHref = buildMailtoHref(email);
  const whatsappHref = buildWhatsAppHref(whatsapp);
  const contactReveal = useReveal<HTMLDivElement>();

  return (
    <>
      {/* Section CTA — Deep Navy Gradient */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B1F3A] via-[#0F2F5A] to-[#1455A3] py-20 lg:py-24">
        {/* Abstract crisp architectural graphics */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 right-24 h-72 w-72 rounded-full border border-[#FFC928]/20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[12%] top-12 hidden h-16 w-16 rotate-12 rounded-2xl bg-[#FFC928]/15 backdrop-blur-sm animate-float-slow lg:block"
        />

        <div className="relative mx-auto flex max-w-5xl flex-col items-start justify-between gap-10 px-4 text-left sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 text-[13px] font-semibold tracking-wide text-[#FFC928]">
              <span
                aria-hidden="true"
                className="h-[2px] w-6 rounded-full bg-[#FFC928]"
              />
              <span>Accompagnement B2B</span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
              Prêt à simplifier vos achats professionnels ?
            </h2>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-[#E2E8F0] sm:text-[17px]">
              Échangeons sur vos besoins et trouvons ensemble les solutions
              adaptées à votre activité.
            </p>
          </div>

          <button
            type="button"
            onClick={onRequestQuote}
            className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-xl bg-[#FFC928] px-8 py-3.5 text-[15px] font-semibold text-[#0B1F3A] shadow-[0_12px_30px_rgba(255,201,40,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F2BA16] whitespace-nowrap shrink-0"
          >
            Demander mon devis
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Section Contact */}
      <section id="contact" className="bg-[#F7F9FC] py-20 lg:py-28">
        <div
          ref={contactReveal.ref}
          className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal ${
            contactReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 text-[13px] font-semibold tracking-wide text-[#1455A3]">
              <span
                aria-hidden="true"
                className="h-[2px] w-6 rounded-full bg-[#FFC928]"
              />
              <span>Contact &amp; Devis</span>
            </div>
            <h2 className="mt-3.5 font-display text-3xl font-bold tracking-[-0.03em] text-[#0B1F3A] sm:text-4xl">
              Parlons de vos besoins
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-[#64748B]">
              Complétez le formulaire pour recevoir une proposition adaptée à
              votre organisation.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Informations de contact à gauche */}
            <aside className="lg:col-span-5">
              <div className="rounded-[24px] border border-[#E2E8F0] bg-white p-7 shadow-[0_8px_30px_-14px_rgba(11,31,58,0.08)] sm:p-8">
                <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                  Coordonnées NOVAWARE
                </h3>
                <p className="mt-1.5 text-[14px] text-[#64748B]">
                  Nos canaux directs pour échanger avec notre équipe commerciale.
                </p>

                <dl className="mt-7 space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EDF3FA] text-[#1455A3]">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#64748B]">
                        Téléphone NOVAWARE
                      </dt>
                      <dd className="mt-0.5 text-[14px] font-semibold text-[#0B1F3A]">
                        {phone && telHref ? (
                          <a
                            href={telHref}
                            className="transition-colors hover:text-[#1455A3]"
                          >
                            {phone}
                          </a>
                        ) : (
                          <span className="font-normal text-[#64748B]">
                            À renseigner avant publication
                          </span>
                        )}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EDF3FA] text-[#1455A3]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#64748B]">
                        E-mail professionnel
                      </dt>
                      <dd className="mt-0.5 text-[14px] font-semibold text-[#0B1F3A]">
                        {email && mailtoHref ? (
                          <a
                            href={mailtoHref}
                            className="break-all transition-colors hover:text-[#1455A3]"
                          >
                            {email}
                          </a>
                        ) : (
                          <span className="font-normal text-[#64748B]">
                            À renseigner avant publication
                          </span>
                        )}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EDF3FA] text-[#1455A3]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#64748B]">
                        Ville
                      </dt>
                      <dd className="mt-0.5 text-[14px] font-semibold text-[#0B1F3A]">
                        {city ? (
                          city
                        ) : (
                          <span className="font-normal text-[#64748B]">
                            Maroc — ville à renseigner
                          </span>
                        )}
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-8 border-t border-[#F1F5F9] pt-6">
                  {whatsappHref ? (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#1455A3]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Contacter sur WhatsApp
                    </a>
                  ) : (
                    <div className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#CBD5E1] bg-[#F7F9FC] px-4 py-3 text-[13px] font-medium text-[#64748B]">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Numéro WhatsApp à configurer
                    </div>
                  )}
                </div>
              </div>
            </aside>

            {/* Formulaire premium à droite */}
            <div className="rounded-[24px] border border-[#E2E8F0] bg-white p-6 shadow-[0_8px_30px_-14px_rgba(11,31,58,0.08)] sm:p-9 lg:col-span-7">
              <QuoteForm
                mode="contact"
                initialCategory={selectedCategory}
                idPrefix="contact"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
