import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { NAV_LINKS } from '../config/siteConfig';

interface HeaderProps {
  onRequestQuote: () => void;
}

export function Header({ onRequestQuote }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  function handleNavClick() {
    setMobileOpen(false);
  }

  function handleQuoteClick() {
    setMobileOpen(false);
    onRequestQuote();
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-[#0B1F3A]/[0.08] bg-white/85 shadow-[0_4px_24px_rgba(11,31,58,0.05)] backdrop-blur-xl'
          : 'border-b border-[#0B1F3A]/[0.05] bg-white/70 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1 : Logo NOVAWARE */}
        <a
          href="#accueil"
          onClick={handleNavClick}
          aria-label="NOVAWARE — Retour à l'accueil"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:rounded"
        >
          <BrandLogo variant="light" />
        </a>

        {/* Zone 2 : Navigation centrale */}
        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-7 lg:flex xl:gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1.5 text-[14px] font-medium text-[#334155] transition-colors duration-200 hover:text-[#1455A3] whitespace-nowrap shrink-0"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[2px] origin-center scale-x-0 rounded-full bg-[#1455A3] transition-transform duration-200 ease-out group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3 : Action CTA jaune + Hamburger mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleQuoteClick}
            className="hidden min-h-[42px] items-center justify-center gap-2 rounded-xl bg-[#FFC928] px-5 py-2.5 text-[14px] font-semibold text-[#0B1F3A] shadow-[0_1px_2px_rgba(11,31,58,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F2BA16] hover:shadow-[0_6px_18px_rgba(255,201,40,0.35)] sm:inline-flex whitespace-nowrap shrink-0"
          >
            Demander un devis
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white/80 text-[#0B1F3A] transition-colors hover:bg-[#F7F9FC] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Menu mobile élégant */}
      {mobileOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Navigation mobile"
          className="border-t border-[#E2E8F0] bg-white/98 px-4 pb-6 pt-4 shadow-xl backdrop-blur-xl lg:hidden sm:px-6"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="flex min-h-[46px] items-center justify-between rounded-xl px-3.5 text-[15px] font-medium text-[#0B1F3A] transition-colors hover:bg-[#EDF3FA] hover:text-[#1455A3]"
              >
                <span>{link.label}</span>
                <ArrowRight className="h-4 w-4 text-[#94A3B8]" aria-hidden="true" />
              </a>
            ))}
          </div>
          <div className="mt-4 border-t border-[#E2E8F0] pt-4 sm:hidden">
            <button
              type="button"
              onClick={handleQuoteClick}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#FFC928] px-5 py-3 text-sm font-semibold text-[#0B1F3A] transition-colors hover:bg-[#F2BA16]"
            >
              Demander un devis
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
