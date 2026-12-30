import { ArrowRight, BookOpen, Package } from 'lucide-react';
import {
  PRODUCT_CATEGORIES,
  type FormCategory,
} from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';
import { ImageWithFallback } from './ImageWithFallback';

interface ProductsSectionProps {
  onOpenCatalogue: () => void;
  onSelectProductQuote: (category: FormCategory) => void;
}

export function ProductsSection({
  onOpenCatalogue,
  onSelectProductQuote,
}: ProductsSectionProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="produits" className="bg-white py-20 lg:py-28">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 text-[13px] font-semibold tracking-wide text-[#1455A3]">
              <span
                aria-hidden="true"
                className="h-[2px] w-6 rounded-full bg-[#FFC928]"
              />
              <span>Nos produits</span>
            </div>
            <h2 className="mt-3.5 font-display text-3xl font-bold tracking-[-0.03em] text-[#0B1F3A] sm:text-4xl">
              Les essentiels pour votre entreprise
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#64748B]">
              Parcourez nos 8 catégories phares et demandez un devis ciblé selon
              les besoins de vos équipes.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenCatalogue}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#FFC928] px-6 py-3 text-[14px] font-semibold text-[#0B1F3A] shadow-[0_6px_18px_rgba(255,201,40,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F2BA16] whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            Demander notre catalogue
          </button>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCT_CATEGORIES.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-[20px] border border-[#E2E8F0] bg-white shadow-[0_2px_10px_rgba(11,31,58,0.03)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#1455A3]/35 hover:shadow-[0_18px_40px_-14px_rgba(11,31,58,0.13)]"
            >
              <div className="relative overflow-hidden bg-[#F7F9FC]">
                <ImageWithFallback
                  src={item.image}
                  alt={item.imageAlt}
                  containerClassName="aspect-[4/3] w-full"
                  className="transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                  fallbackIcon={<Package className="h-6 w-6" aria-hidden="true" />}
                  fallbackLabel={item.title}
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div>
                  <h3 className="font-display text-[17px] font-bold tracking-[-0.015em] text-[#0B1F3A] transition-colors group-hover:text-[#1455A3]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#64748B]">
                    {item.subtitle}
                  </p>
                </div>

                <div className="mt-auto pt-5">
                  <button
                    type="button"
                    onClick={() => onSelectProductQuote(item.formCategory)}
                    className="inline-flex min-h-[38px] w-full items-center justify-between border-t border-[#F1F5F9] pt-3.5 text-[13px] font-semibold text-[#1455A3] transition-colors hover:text-[#0B1F3A]"
                  >
                    <span>Demander un devis</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
