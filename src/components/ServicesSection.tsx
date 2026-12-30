import {
  ArrowRight,
  Briefcase,
  Check,
  FileText,
  Monitor,
  Printer,
} from 'lucide-react';
import {
  SERVICES,
  type FormCategory,
  type ServiceCategoryId,
} from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';
import { ImageWithFallback } from './ImageWithFallback';

interface ServicesSectionProps {
  onSelectServiceQuote: (category: FormCategory) => void;
}

const SERVICE_ICONS: Record<ServiceCategoryId, typeof FileText> = {
  papeterie: FileText,
  fournitures: Briefcase,
  informatique: Monitor,
  consommables: Printer,
};

export function ServicesSection({
  onSelectServiceQuote,
}: ServicesSectionProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="services" className="bg-[#F7F9FC] py-20 lg:py-28">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 text-[13px] font-semibold tracking-wide text-[#1455A3]">
              <span
                aria-hidden="true"
                className="h-[2px] w-6 rounded-full bg-[#FFC928]"
              />
              <span>Nos services</span>
            </div>
            <h2 className="mt-3.5 font-display text-3xl font-bold tracking-[-0.03em] text-[#0B1F3A] sm:text-4xl">
              Des solutions pensées pour les professionnels
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#64748B]">
            Découvrez nos quatre pôles d&apos;approvisionnement conçus pour
            simplifier le quotidien de vos équipes.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id];
            return (
              <article
                key={service.id}
                className="group flex flex-col overflow-hidden rounded-[20px] border border-[#E2E8F0] bg-white shadow-[0_2px_12px_rgba(11,31,58,0.03)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#1455A3]/35 hover:shadow-[0_20px_48px_-14px_rgba(11,31,58,0.12)]"
              >
                <div className="relative overflow-hidden bg-[#F1F5F9]">
                  <ImageWithFallback
                    src={service.image}
                    alt={service.imageAlt}
                    containerClassName="aspect-[16/10] w-full"
                    className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    fallbackIcon={<Icon className="h-6 w-6" aria-hidden="true" />}
                    fallbackLabel={service.title}
                  />
                </div>

                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EDF3FA] text-[#1455A3] transition-colors duration-200 group-hover:bg-[#1455A3] group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#0B1F3A]">
                        {service.title}
                      </h3>
                    </div>
                    <span className="font-display text-sm font-semibold text-[#94A3B8] tabular-nums">
                      {service.index}
                    </span>
                  </div>

                  <p className="mt-4 text-[15px] leading-relaxed text-[#64748B]">
                    {service.description}
                  </p>

                  <ul className="mt-6 grid grid-cols-1 gap-x-4 gap-y-2.5 border-t border-[#F1F5F9] pt-5 sm:grid-cols-2">
                    {service.products.map((product) => (
                      <li
                        key={product}
                        className="flex items-center gap-2.5 text-[14px] text-[#334155]"
                      >
                        <Check
                          className="h-4 w-4 shrink-0 text-[#1455A3]"
                          aria-hidden="true"
                        />
                        <span>{product}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-7">
                    <button
                      type="button"
                      onClick={() => onSelectServiceQuote(service.formCategory)}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-[14px] font-semibold text-white transition-all duration-200 hover:bg-[#1455A3] sm:w-auto whitespace-nowrap"
                    >
                      Demander un devis
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
