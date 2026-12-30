import { useEffect } from 'react';
import { BookOpen, X } from 'lucide-react';
import { QuoteForm } from './QuoteForm';
import type { FormCategory } from '../config/siteConfig';

interface CatalogueModalProps {
  open: boolean;
  initialCategory?: FormCategory;
  onClose: () => void;
}

export function CatalogueModal({
  open,
  initialCategory = 'Demande générale',
  onClose,
}: CatalogueModalProps) {
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="catalogue-modal-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0B1F3A]/60 backdrop-blur-[3px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[24px] border border-[#E2E8F0] bg-white p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-5">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EDF3FA] text-[#1455A3]">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="catalogue-modal-title"
                className="font-display text-xl font-bold tracking-[-0.02em] text-[#0B1F3A] sm:text-2xl"
              >
                Demander notre catalogue
              </h2>
              <p className="mt-1 text-sm text-[#64748B]">
                Complétez vos coordonnées professionnelles pour recevoir la présentation de nos gammes.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fenêtre"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#64748B] transition-colors hover:bg-[#F7F9FC] hover:text-[#0B1F3A]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="pt-6">
          <QuoteForm
            mode="catalogue"
            initialCategory={initialCategory}
            idPrefix="catalogue"
          />
        </div>
      </div>
    </div>
  );
}
