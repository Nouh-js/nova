/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CatalogueModal } from './components/CatalogueModal';
import { CtaAndContactSection } from './components/CtaAndContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductsSection } from './components/ProductsSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyAndSectorsSection } from './components/WhyAndSectorsSection';
import type { FormCategory } from './config/siteConfig';

export default function App() {
  const [selectedCategory, setSelectedCategory] =
    useState<FormCategory>('Demande générale');
  const [catalogueOpen, setCatalogueOpen] = useState(false);

  // Dynamic canonical & og:url resolution for SEO
  useEffect(() => {
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    let canonicalLink = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>(
      'meta[property="og:url"]'
    );
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = canonicalUrl;
  }, []);

  const navigateToQuoteForm = useCallback((category?: FormCategory) => {
    if (category) {
      setSelectedCategory(category);
    }
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      const nameInput = document.getElementById('contact-fullName');
      if (nameInput instanceof HTMLInputElement) {
        nameInput.focus({ preventScroll: true });
      }
    }, 550);
  }, []);

  const handleRequestGeneralQuote = useCallback(() => {
    navigateToQuoteForm('Demande générale');
  }, [navigateToQuoteForm]);

  const handleSelectServiceQuote = useCallback(
    (category: FormCategory) => {
      navigateToQuoteForm(category);
    },
    [navigateToQuoteForm]
  );

  const handleOpenCatalogue = useCallback(() => {
    setCatalogueOpen(true);
  }, []);

  const handleCloseCatalogue = useCallback(() => {
    setCatalogueOpen(false);
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#0B1F3A]">
      <a
        href="#contenu-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[#0B1F3A] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Aller au contenu principal
      </a>

      <Header onRequestQuote={handleRequestGeneralQuote} />

      <main id="contenu-principal">
        <HeroSection onRequestQuote={handleRequestGeneralQuote} />
        <AboutSection onRequestQuote={handleRequestGeneralQuote} />
        <ServicesSection onSelectServiceQuote={handleSelectServiceQuote} />
        <ProductsSection
          onOpenCatalogue={handleOpenCatalogue}
          onSelectProductQuote={handleSelectServiceQuote}
        />
        <WhyAndSectorsSection onRequestQuote={handleRequestGeneralQuote} />
        <CtaAndContactSection
          selectedCategory={selectedCategory}
          onRequestQuote={handleRequestGeneralQuote}
        />
      </main>

      <Footer />

      <CatalogueModal
        open={catalogueOpen}
        initialCategory={selectedCategory}
        onClose={handleCloseCatalogue}
      />
    </div>
  );
}
