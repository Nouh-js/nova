export type ServiceCategoryId =
  | 'papeterie'
  | 'fournitures'
  | 'informatique'
  | 'consommables';

export type FormCategory =
  | 'Papeterie'
  | 'Fournitures de bureau'
  | 'Matériel informatique'
  | "Consommables d'impression"
  | 'Demande générale';

export type ProductVisualId =
  | 'papier'
  | 'stylos'
  | 'classement'
  | 'accessoires'
  | 'ordinateurs'
  | 'equipements'
  | 'imprimantes'
  | 'cartouches';

export interface SiteContactConfig {
  phone: string;
  email: string;
  city: string;
  whatsapp: string;
}

/**
 * Configuration centralisée NOVAWARE.
 * Remplacez ces valeurs via les variables d'environnement VITE_NOVAWARE_*
 * ou directement ici avant la mise en ligne.
 * Aucune coordonnée fictive n'est renseignée par défaut.
 */
export const SITE_CONFIG = {
  brandName: 'NOVAWARE',
  // Emplacement prévu pour le logo officiel bleu et jaune (ex: "/logo-novaware.svg" ou URL HTTPS)
  logoUrl: (import.meta.env.VITE_NOVAWARE_LOGO_URL ?? '').trim(),
  contact: {
    phone: (import.meta.env.VITE_NOVAWARE_PHONE ?? '').trim(),
    email: (import.meta.env.VITE_NOVAWARE_EMAIL ?? '').trim(),
    city: (import.meta.env.VITE_NOVAWARE_CITY ?? '').trim(),
    whatsapp: (import.meta.env.VITE_NOVAWARE_WHATSAPP ?? '').trim(),
  } satisfies SiteContactConfig,
};

export function sanitizeImageUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:'
      ? parsed.toString()
      : '';
  } catch {
    return '';
  }
}

export function buildTelHref(phone: string): string {
  const digits = phone.replace(/[^0-9+]/g, '');
  return digits.length >= 6 ? `tel:${digits}` : '';
}

export function buildMailtoHref(email: string): string {
  const trimmed = email.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)
    ? `mailto:${trimmed}`
    : '';
}

export function buildWhatsAppHref(whatsapp: string): string {
  const digits = whatsapp.replace(/[^0-9]/g, '');
  if (digits.length < 8) return '';
  const text = encodeURIComponent(
    'Bonjour NOVAWARE, je souhaite obtenir des informations pour un devis professionnel.'
  );
  return `https://wa.me/${digits}?text=${text}`;
}

export const HERO_MEDIA = {
  main: '/src/assets/images/hero_novaware_composition_1798641268914.jpg',
  laptop: '/src/assets/images/product_ordinateurs_1798641631666.jpg',
  pens: '/src/assets/images/product_ecriture_stylos_1798641631069.jpg',
  printer: '/src/assets/images/product_imprimantes_1798641631953.jpg',
};

export const ABOUT_IMAGE =
  '/src/assets/images/about_modern_workspace_1798641269679.jpg';

export const FORM_CATEGORIES: readonly FormCategory[] = [
  'Papeterie',
  'Fournitures de bureau',
  'Matériel informatique',
  "Consommables d'impression",
  'Demande générale',
];

export interface ServiceItem {
  id: ServiceCategoryId;
  index: string;
  title: string;
  formCategory: FormCategory;
  description: string;
  products: readonly string[];
  image: string;
  imageAlt: string;
}

export const SERVICES: readonly ServiceItem[] = [
  {
    id: 'papeterie',
    index: '01',
    title: 'Papeterie',
    formCategory: 'Papeterie',
    description:
      "Une gamme d'articles de papeterie pour accompagner vos activités administratives et professionnelles.",
    products: [
      'Papier A4 et A3',
      'Cahiers et blocs-notes',
      'Stylos et crayons',
      'Enveloppes',
      'Agendas',
      'Étiquettes',
      "Articles d'écriture",
    ],
    image: '/src/assets/images/service_papeterie_1798641270284.jpg',
    imageAlt:
      "Assortiment d'articles de papeterie professionnelle : ramettes de papier, cahiers, enveloppes et stylos",
  },
  {
    id: 'fournitures',
    index: '02',
    title: 'Fournitures de bureau',
    formCategory: 'Fournitures de bureau',
    description:
      'Tous les équipements et accessoires essentiels pour organiser et optimiser votre environnement de travail.',
    products: [
      'Classeurs',
      'Chemises et dossiers',
      'Archivage',
      'Agrafeuses',
      'Perforatrices',
      'Organisateurs',
      'Accessoires de bureau',
    ],
    image: '/src/assets/images/service_fournitures_1798641271090.jpg',
    imageAlt:
      'Fournitures de bureau professionnelles : classeurs bleus, dossiers, boîte d’archivage, agrafeuse et perforatrice',
  },
  {
    id: 'informatique',
    index: '03',
    title: 'Matériel informatique',
    formCategory: 'Matériel informatique',
    description:
      'Des équipements informatiques adaptés aux besoins des entreprises et des professionnels.',
    products: [
      'Ordinateurs portables',
      'Ordinateurs de bureau',
      'Écrans',
      'Claviers et souris',
      'Accessoires informatiques',
      'Périphériques',
      'Équipements réseau',
    ],
    image: '/src/assets/images/service_informatique_1798641270421.jpg',
    imageAlt:
      'Matériel informatique professionnel : écran, ordinateur portable, clavier, souris, station d’accueil et switch réseau',
  },
  {
    id: 'consommables',
    index: '04',
    title: "Consommables d'impression",
    formCategory: "Consommables d'impression",
    description:
      "Des solutions pour accompagner les besoins d'impression quotidiens des organisations.",
    products: [
      "Cartouches d'encre",
      'Toners',
      "Papier d'impression",
      'Consommables pour imprimantes',
      "Accessoires d'impression",
    ],
    image: '/src/assets/images/service_consommables_1798641270886.jpg',
    imageAlt:
      "Consommables d'impression professionnels : imprimante laser, ramettes de papier, toners et cartouches d'encre",
  },
];

export interface ProductCategoryItem {
  id: ProductVisualId;
  index: string;
  title: string;
  subtitle: string;
  formCategory: FormCategory;
  image: string;
  imageAlt: string;
}

export const PRODUCT_CATEGORIES: readonly ProductCategoryItem[] = [
  {
    id: 'papier',
    index: '01',
    title: 'Papier et ramettes',
    subtitle: 'Formats A4, A3 et papier d’impression courant',
    formCategory: 'Papeterie',
    image: '/src/assets/images/product_papier_ramettes_1798641632495.jpg',
    imageAlt: 'Ramettes de papier blanc A4 et A3 empilées avec rubans bleus et jaunes',
  },
  {
    id: 'stylos',
    index: '02',
    title: 'Écriture',
    subtitle: 'Stylos, billes, marqueurs et crayons',
    formCategory: 'Papeterie',
    image: '/src/assets/images/product_ecriture_stylos_1798641631069.jpg',
    imageAlt: 'Assortiment professionnel de stylos en métal, bleu foncé, bleu, crayons et stylo jaune',
  },
  {
    id: 'classement',
    index: '03',
    title: 'Classement',
    subtitle: 'Classeurs, dossiers, chemises et archivage',
    formCategory: 'Fournitures de bureau',
    image: '/src/assets/images/product_classement_archivage_1798641631700.jpg',
    imageAlt: 'Classeurs bleu profond et bleu royal, dossiers et boîte d’archivage',
  },
  {
    id: 'accessoires',
    index: '04',
    title: 'Accessoires de bureau',
    subtitle: 'Agrafeuses, perforatrices et organisateurs',
    formCategory: 'Fournitures de bureau',
    image: '/src/assets/images/product_accessoires_bureau_1798641631630.jpg',
    imageAlt: 'Agrafeuse, perforatrice, organiseur de bureau, trombones et bloc de notes jaune',
  },
  {
    id: 'ordinateurs',
    index: '05',
    title: 'Ordinateurs',
    subtitle: 'Postes portables et ordinateurs de bureau',
    formCategory: 'Matériel informatique',
    image: '/src/assets/images/product_ordinateurs_1798641631666.jpg',
    imageAlt: 'Ordinateur portable professionnel en aluminium posé sur un socle clair',
  },
  {
    id: 'equipements',
    index: '06',
    title: 'Matériel informatique',
    subtitle: 'Écrans, claviers, souris et réseau',
    formCategory: 'Matériel informatique',
    image: '/src/assets/images/service_informatique_1798641270421.jpg',
    imageAlt: 'Écran professionnel, clavier sans fil, souris ergonomique, station d’accueil et switch réseau',
  },
  {
    id: 'imprimantes',
    index: '07',
    title: 'Imprimantes',
    subtitle: 'Solutions d’impression pour équipes et bureaux',
    formCategory: "Consommables d'impression",
    image: '/src/assets/images/product_imprimantes_1798641631953.jpg',
    imageAlt: 'Imprimante laser multifonction blanche et anthracite pour bureau',
  },
  {
    id: 'cartouches',
    index: '08',
    title: 'Cartouches et toners',
    subtitle: 'Consommables adaptés à vos équipements',
    formCategory: "Consommables d'impression",
    image: '/src/assets/images/service_consommables_1798641270886.jpg',
    imageAlt: 'Toners et cartouches d’encre professionnels pour imprimantes laser et jet d’encre',
  },
];

export interface AdvantageItem {
  id: string;
  title: string;
  description: string;
}

export const ADVANTAGES: readonly AdvantageItem[] = [
  {
    id: 'offre',
    title: 'Offre diversifiée',
    description:
      'Une sélection complète de produits pour répondre aux besoins quotidiens des professionnels.',
  },
  {
    id: 'accompagnement',
    title: 'Accompagnement personnalisé',
    description:
      'Des solutions adaptées aux besoins et aux contraintes de chaque organisation.',
  },
  {
    id: 'interlocuteur',
    title: 'Interlocuteur unique',
    description:
      "Simplifiez la gestion de vos achats de fournitures et d'équipements professionnels.",
  },
  {
    id: 'approche',
    title: 'Approche professionnelle',
    description:
      "Une relation commerciale fondée sur l'écoute, la transparence et la confiance.",
  },
];

export interface SectorItem {
  id: string;
  title: string;
  description: string;
}

export const CLIENT_SECTORS: readonly SectorItem[] = [
  {
    id: 'pme',
    title: 'Entreprises et PME',
    description: 'Approvisionnement régulier pour vos équipes et bureaux.',
  },
  {
    id: 'ecoles',
    title: 'Établissements scolaires',
    description: 'Papeterie, fournitures et équipements pédagogiques.',
  },
  {
    id: 'administrations',
    title: 'Administrations',
    description: 'Solutions de classement, impression et équipement courant.',
  },
  {
    id: 'formation',
    title: 'Centres de formation',
    description: 'Postes informatiques, consommables et fournitures de salle.',
  },
  {
    id: 'cabinets',
    title: 'Professions libérales',
    description: 'Matériel fiable pour votre gestion administrative quotidienne.',
  },
  {
    id: 'callcenters',
    title: "Centres d'appels",
    description: 'Périphériques, accessoires et équipements pour plateaux.',
  },
  {
    id: 'associations',
    title: 'Organisations et associations',
    description: 'Accompagnement souple selon vos besoins et budgets.',
  },
];

export const NAV_LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'À propos', href: '#a-propos' },
  { label: 'Services', href: '#services' },
  { label: 'Produits', href: '#produits' },
  { label: 'Pourquoi nous ?', href: '#pourquoi' },
  { label: 'Contact', href: '#contact' },
] as const;
