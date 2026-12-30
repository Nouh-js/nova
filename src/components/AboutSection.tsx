import { ArrowRight, Building2, Compass, Layers, UserCheck } from 'lucide-react';
import { ABOUT_IMAGE } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';
import { ImageWithFallback } from './ImageWithFallback';

interface AboutSectionProps {
  onRequestQuote: () => void;
}

export function AboutSection({ onRequestQuote }: AboutSectionProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="a-propos" className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div
        ref={ref}
        className={`mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8 reveal ${
          visible ? 'is-visible' : ''
        }`}
      >
        {/* Left editorial photograph with pale blue backdrop offset */}
        <div className="relative lg:col-span-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-5 -left-5 hidden h-[82%] w-[86%] rounded-[24px] bg-[#EDF3FA] sm:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-3 right-10 hidden h-2 w-24 rounded-full bg-[#FFC928] sm:block"
          />
          <ImageWithFallback
            src={ABOUT_IMAGE}
            alt="Espace de travail moderne et lumineux équipé de solutions professionnelles"
            containerClassName="relative aspect-[4/3] w-full rounded-[22px] border border-[#E2E8F0] shadow-[0_20px_50px_-18px_rgba(11,31,58,0.14)] lg:aspect-auto lg:h-full lg:min-h-[460px]"
            fallbackIcon={<Building2 className="h-6 w-6" aria-hidden="true" />}
            fallbackLabel="Espace de travail professionnel moderne"
          />
        </div>

        {/* Right editorial copy */}
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-[12px] font-bold tracking-[0.14em] text-[#1455A3] uppercase">
            À propos de NOVAWARE
          </p>

          <div
            aria-hidden="true"
            className="mt-4 h-[3px] w-12 rounded-full bg-[#FFC928]"
          />

          <h2 className="mt-5 font-display text-3xl font-bold tracking-[-0.03em] text-[#0B1F3A] sm:text-4xl">
            Un partenaire pour vos besoins quotidiens
          </h2>

          <div className="mt-6 space-y-4 text-[16px] leading-[1.72] text-[#64748B]">
            <p>
              Chez NOVAWARE, nous accompagnons les entreprises et les
              professionnels dans l&apos;équipement et l&apos;approvisionnement
              de leurs espaces de travail.
            </p>
            <p>
              Notre offre regroupe une sélection de fournitures de bureau,
              d&apos;articles de papeterie, de consommables et de matériel
              informatique pour répondre aux besoins des organisations.
            </p>
            <p>
              Notre ambition est de simplifier vos achats professionnels en vous
              proposant un interlocuteur unique et des solutions adaptées à vos
              exigences.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 rounded-2xl bg-[#F7F9FC] p-6 sm:grid-cols-3">
            <div className="space-y-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#1455A3] shadow-sm">
                <Layers className="h-4 w-4" aria-hidden="true" />
              </div>
              <p className="font-display text-sm font-semibold text-[#0B1F3A]">
                Offre regroupée
              </p>
              <p className="text-[13px] leading-relaxed text-[#64748B]">
                Papeterie, bureau et informatique réunis.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#1455A3] shadow-sm">
                <UserCheck className="h-4 w-4" aria-hidden="true" />
              </div>
              <p className="font-display text-sm font-semibold text-[#0B1F3A]">
                Contact dédié
              </p>
              <p className="text-[13px] leading-relaxed text-[#64748B]">
                Un interlocuteur unique pour vos achats.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#1455A3] shadow-sm">
                <Compass className="h-4 w-4" aria-hidden="true" />
              </div>
              <p className="font-display text-sm font-semibold text-[#0B1F3A]">
                Présence Maroc
              </p>
              <p className="text-[13px] leading-relaxed text-[#64748B]">
                Solutions pensées pour les pros.
              </p>
            </div>
          </div>

          <div className="mt-8">
            <button
              type="button"
              onClick={onRequestQuote}
              className="group inline-flex items-center gap-2 text-[15px] font-semibold text-[#1455A3] transition-colors hover:text-[#0B1F3A]"
            >
              Échanger sur vos besoins
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
