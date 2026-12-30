import {
  ArrowDownRight,
  ArrowRight,
  Briefcase,
  FileText,
  Laptop,
  PenTool,
  Printer,
} from 'lucide-react';
import { HERO_MEDIA } from '../config/siteConfig';
import { ImageWithFallback } from './ImageWithFallback';

interface HeroSectionProps {
  onRequestQuote: () => void;
}

export function HeroSection({ onRequestQuote }: HeroSectionProps) {
  return (
    <section
      id="accueil"
      className="relative overflow-hidden bg-[#FFFFFF] pb-20 pt-28 sm:pb-24 sm:pt-32 lg:pb-28 lg:pt-36"
    >
      {/* Subtle ambient background field */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_30%,rgba(20,85,163,0.08),transparent_70%),radial-gradient(ellipse_40%_40%_at_15%_15%,rgba(255,201,40,0.06),transparent_60%)]"
      />
      {/* Ultra-fine architectural grid pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(20,85,163,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,85,163,0.045) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage:
            'radial-gradient(ellipse 75% 75% at 70% 40%, #000 10%, transparent 80%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 75% at 70% 40%, #000 10%, transparent 80%)',
        }}
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left column : Copy & CTAs */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2.5 text-[13px] font-semibold tracking-wide text-[#1455A3]">
            <span
              aria-hidden="true"
              className="h-[2px] w-7 rounded-full bg-[#FFC928]"
            />
            <span>Votre partenaire professionnel au Maroc</span>
          </div>

          <h1
            className="mt-6 font-display font-extrabold tracking-[-0.035em] text-[#0B1F3A]"
            style={{
              fontSize: 'clamp(2.5rem, 4.7vw, 4.15rem)',
              lineHeight: 1.06,
            }}
          >
            Tout pour{' '}
            <span className="relative inline-block text-[#1455A3]">
              équiper
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 right-0 h-[4px] rounded-full bg-[#FFC928]"
              />
            </span>
            <br />
            votre entreprise.
          </h1>

          <p className="mt-7 max-w-[540px] text-base leading-[1.7] text-[#64748B] sm:text-[18px]">
            Papeterie, fournitures de bureau et matériel informatique :
            NOVAWARE simplifie vos achats professionnels avec des solutions
            adaptées à votre activité.
          </p>

          <div className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onRequestQuote}
              className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-[#FFC928] px-7 py-3.5 text-[15px] font-semibold text-[#0B1F3A] shadow-[0_8px_24px_rgba(255,201,40,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F2BA16] hover:shadow-[0_12px_28px_rgba(255,201,40,0.4)] whitespace-nowrap"
            >
              Demander un devis
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href="#services"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] bg-white/90 px-6 py-3.5 text-[15px] font-semibold text-[#0B1F3A] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1455A3]/40 hover:bg-[#F7F9FC] hover:text-[#1455A3] whitespace-nowrap"
            >
              Explorer nos solutions
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Minimalist icon strip below CTAs */}
          <div className="mt-12 grid max-w-lg grid-cols-2 gap-x-6 gap-y-4 border-t border-[#E2E8F0] pt-7 sm:grid-cols-4">
            {[
              { icon: FileText, label: 'Papeterie' },
              { icon: Briefcase, label: 'Bureau' },
              { icon: Laptop, label: 'Informatique' },
              { icon: Printer, label: 'Impression' },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 text-[13px] font-medium text-[#475569]"
              >
                <Icon
                  className="h-4 w-4 shrink-0 text-[#1455A3]"
                  aria-hidden="true"
                />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right column : Multi-layered floating B2B visual composition */}
        <div className="relative mx-auto w-full max-w-[600px] lg:col-span-6 lg:max-w-none">
          {/* Geometric architectural backing shapes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-4 top-10 hidden h-[72%] w-[78%] rounded-[28px] bg-gradient-to-br from-[#EDF3FA] to-[#DCE7F5] sm:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-5 right-10 hidden h-20 w-44 rounded-2xl bg-[#1455A3] opacity-90 sm:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-4 left-20 hidden h-10 w-10 rounded-xl bg-[#FFC928] sm:block"
          />

          {/* Layered card stage */}
          <div className="relative pb-10 pt-4 sm:pb-14 sm:pl-10 sm:pr-4 sm:pt-8">
            {/* Primary focal composition card */}
            <div className="relative z-10 overflow-hidden rounded-[24px] border border-white bg-white p-2 shadow-[0_28px_70px_-15px_rgba(11,31,58,0.18)]">
              <ImageWithFallback
                src={HERO_MEDIA.main}
                alt="Composition professionnelle NOVAWARE réunissant ordinateur portable, imprimante, ramettes de papier A4, classeurs bleus, carnet jaune et stylos"
                loading="eager"
                containerClassName="aspect-[4/3] w-full rounded-[18px]"
                fallbackIcon={<Laptop className="h-7 w-7" aria-hidden="true" />}
                fallbackLabel="Équipements professionnels NOVAWARE"
              />
            </div>

            {/* Floating card 1 : Top-left aluminum laptop */}
            <div className="animate-float-slow relative z-20 mt-4 hidden w-[38%] overflow-hidden rounded-[18px] border border-[#E2E8F0]/90 bg-white p-1.5 shadow-[0_20px_48px_-12px_rgba(11,31,58,0.2)] sm:absolute sm:-left-4 sm:-top-2 sm:mt-0 sm:block">
              <ImageWithFallback
                src={HERO_MEDIA.laptop}
                alt="Ordinateur portable professionnel en aluminium"
                loading="eager"
                containerClassName="aspect-[4/3] w-full rounded-[13px]"
                fallbackIcon={<Laptop className="h-5 w-5" aria-hidden="true" />}
                fallbackLabel="Ordinateurs"
              />
              <div className="flex items-center justify-between px-2.5 py-2">
                <span className="text-[12px] font-semibold text-[#0B1F3A]">
                  Informatique
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#1455A3]"
                />
              </div>
            </div>

            {/* Floating card 2 : Bottom-left stationery & pens */}
            <div className="animate-float-reverse relative z-20 hidden w-[36%] overflow-hidden rounded-[18px] border border-[#E2E8F0]/90 bg-white p-1.5 shadow-[0_20px_48px_-12px_rgba(11,31,58,0.18)] sm:absolute sm:bottom-2 sm:left-0 sm:block">
              <ImageWithFallback
                src={HERO_MEDIA.pens}
                alt="Stylos et instruments d'écriture professionnels"
                loading="eager"
                containerClassName="aspect-[4/3] w-full rounded-[13px]"
                fallbackIcon={<PenTool className="h-5 w-5" aria-hidden="true" />}
                fallbackLabel="Écriture"
              />
              <div className="flex items-center justify-between px-2.5 py-2">
                <span className="text-[12px] font-semibold text-[#0B1F3A]">
                  Papeterie
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-4 rounded-full bg-[#FFC928]"
                />
              </div>
            </div>

            {/* Floating card 3 : Bottom-right compact printer card */}
            <div className="animate-float-slow relative z-20 hidden w-[31%] overflow-hidden rounded-[18px] border border-[#E2E8F0]/90 bg-white p-1.5 shadow-[0_20px_48px_-12px_rgba(11,31,58,0.2)] sm:absolute sm:-bottom-1 sm:right-2 sm:block">
              <ImageWithFallback
                src={HERO_MEDIA.printer}
                alt="Imprimante laser multifonction de bureau"
                loading="eager"
                containerClassName="aspect-[4/3] w-full rounded-[13px]"
                fallbackIcon={<Printer className="h-5 w-5" aria-hidden="true" />}
                fallbackLabel="Imprimantes"
              />
              <div className="flex items-center justify-between px-2.5 py-1.5">
                <span className="text-[12px] font-semibold text-[#0B1F3A]">
                  Impression
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#1455A3]"
                />
              </div>
            </div>

            {/* Mobile secondary trio below main card */}
            <div className="mt-4 grid grid-cols-3 gap-3 sm:hidden">
              {[
                { src: HERO_MEDIA.laptop, alt: 'Ordinateurs professionnels', label: 'Informatique' },
                { src: HERO_MEDIA.pens, alt: 'Stylos et papeterie', label: 'Papeterie' },
                { src: HERO_MEDIA.printer, alt: 'Imprimantes professionnelles', label: 'Impression' },
              ].map((card) => (
                <div
                  key={card.label}
                  className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white p-1 shadow-sm"
                >
                  <ImageWithFallback
                    src={card.src}
                    alt={card.alt}
                    containerClassName="aspect-[4/3] w-full rounded-lg"
                  />
                  <p className="px-1.5 py-1.5 text-center text-[11px] font-semibold text-[#0B1F3A]">
                    {card.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
