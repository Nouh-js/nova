import {
  ArrowRight,
  Briefcase,
  Building2,
  GraduationCap,
  Handshake,
  Headphones,
  Landmark,
  Layers,
  Scale,
  UserCheck,
  Users,
} from 'lucide-react';
import { ADVANTAGES, CLIENT_SECTORS } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';

const ADVANTAGE_ICONS: Record<string, typeof Layers> = {
  offre: Layers,
  accompagnement: UserCheck,
  interlocuteur: Handshake,
  approche: Briefcase,
};

const SECTOR_ICONS: Record<string, typeof Building2> = {
  pme: Building2,
  ecoles: GraduationCap,
  administrations: Landmark,
  formation: GraduationCap,
  cabinets: Scale,
  callcenters: Headphones,
  associations: Users,
};

interface WhyAndSectorsSectionProps {
  onRequestQuote: () => void;
}

export function WhyAndSectorsSection({
  onRequestQuote,
}: WhyAndSectorsSectionProps) {
  const whyReveal = useReveal<HTMLDivElement>();
  const sectorsReveal = useReveal<HTMLDivElement>();

  const primarySectors = CLIENT_SECTORS.slice(0, 6);
  const seventhSector = CLIENT_SECTORS[6];
  const SeventhIcon = seventhSector
    ? (SECTOR_ICONS[seventhSector.id] ?? Users)
    : Users;

  return (
    <>
      {/* Pourquoi NOVAWARE — Deep Navy Glassmorphic Section */}
      <section
        id="pourquoi"
        className="relative overflow-hidden bg-[#0B1F3A] py-20 lg:py-28"
      >
        {/* Subtle radial atmospheric depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_15%_10%,rgba(20,85,163,0.45),transparent_70%),radial-gradient(ellipse_40%_50%_at_90%_90%,rgba(255,201,40,0.08),transparent_65%)]"
        />

        <div
          ref={whyReveal.ref}
          className={`relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal ${
            whyReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 text-[13px] font-semibold tracking-wide text-[#FFC928]">
              <span
                aria-hidden="true"
                className="h-[2px] w-6 rounded-full bg-[#FFC928]"
              />
              <span>Nos engagements</span>
            </div>
            <h2 className="mt-3.5 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
              Pourquoi choisir NOVAWARE ?
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-[#CBD5E1]">
              Une approche B2B structurée pour simplifier vos achats et sécuriser
              l&apos;approvisionnement de vos équipes.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ADVANTAGES.map((advantage, idx) => {
              const Icon = ADVANTAGE_ICONS[advantage.id] ?? Layers;
              return (
                <article
                  key={advantage.id}
                  className="group flex flex-col rounded-[20px] border border-white/[0.12] bg-white/[0.05] p-7 backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#FFC928]/45 hover:bg-white/[0.08]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#FFC928]/25 bg-[#FFC928]/15 text-[#FFC928] transition-colors duration-200 group-hover:bg-[#FFC928] group-hover:text-[#0B1F3A]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-display text-sm font-semibold text-white/40 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-[18px] font-bold tracking-[-0.01em] text-white">
                    {advantage.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-[#CBD5E1]">
                    {advantage.description}
                  </p>

                  <span
                    aria-hidden="true"
                    className="mt-auto pt-6"
                  >
                    <span className="block h-[2px] w-8 rounded-full bg-[#FFC928]/60 transition-all duration-300 group-hover:w-14 group-hover:bg-[#FFC928]" />
                  </span>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Secteurs accompagnés — Cartes horizontales épurées */}
      <section id="secteurs" className="bg-[#FFFFFF] py-20 lg:py-28">
        <div
          ref={sectorsReveal.ref}
          className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal ${
            sectorsReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 text-[13px] font-semibold tracking-wide text-[#1455A3]">
              <span
                aria-hidden="true"
                className="h-[2px] w-6 rounded-full bg-[#FFC928]"
              />
              <span>Secteurs accompagnés</span>
            </div>
            <h2 className="mt-3.5 font-display text-3xl font-bold tracking-[-0.03em] text-[#0B1F3A] sm:text-4xl">
              Des solutions pour tous les professionnels
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#64748B]">
              Nous adaptons notre accompagnement aux réalités opérationnelles de
              chaque structure.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {primarySectors.map((sector) => {
              const Icon = SECTOR_ICONS[sector.id] ?? Building2;
              return (
                <article
                  key={sector.id}
                  className="group flex items-start gap-4 rounded-[18px] border border-[#E2E8F0] bg-[#F7F9FC]/70 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1455A3]/30 hover:bg-white hover:shadow-[0_14px_32px_-14px_rgba(11,31,58,0.1)]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#1455A3] shadow-sm transition-colors duration-200 group-hover:bg-[#1455A3] group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-[16px] font-bold tracking-[-0.01em] text-[#0B1F3A]">
                      {sector.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-[#64748B]">
                      {sector.description}
                    </p>
                  </div>
                </article>
              );
            })}

            {seventhSector ? (
              <article className="group flex items-start gap-4 rounded-[18px] border border-[#E2E8F0] bg-[#F7F9FC]/70 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1455A3]/30 hover:bg-white hover:shadow-[0_14px_32px_-14px_rgba(11,31,58,0.1)]">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#1455A3] shadow-sm transition-colors duration-200 group-hover:bg-[#1455A3] group-hover:text-white">
                  <SeventhIcon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-[16px] font-bold tracking-[-0.01em] text-[#0B1F3A]">
                    {seventhSector.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[#64748B]">
                    {seventhSector.description}
                  </p>
                </div>
              </article>
            ) : null}

            {/* Balanced closing horizontal CTA card spanning remaining 2 columns on lg */}
            <div className="flex flex-col items-start justify-between gap-5 rounded-[18px] bg-[#EDF3FA] p-6 sm:flex-row sm:items-center md:col-span-2 lg:col-span-2">
              <div>
                <h3 className="font-display text-[17px] font-bold text-[#0B1F3A]">
                  Une autre structure ou un besoin spécifique ?
                </h3>
                <p className="mt-1 text-[14px] text-[#475569]">
                  Parlez-nous de vos exigences pour construire une réponse sur mesure.
                </p>
              </div>
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#1455A3] px-5 py-2.5 text-[14px] font-semibold text-white transition-all duration-200 hover:bg-[#0B1F3A] whitespace-nowrap shrink-0"
              >
                Nous contacter
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
