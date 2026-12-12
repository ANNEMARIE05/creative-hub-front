export type AppRoute =
  | 'accueil'
  | 'talents'
  | 'missions'
  | 'formations'
  | 'tarifs'
  | 'profil'
  | 'dashboard'
  | 'auth';

export type CountryCode = 'CI' | 'SN' | 'CM' | 'BJ' | 'BF' | 'TG' | 'MA';

export interface CategoryItem {
  id: string;
  title: string;
  prosCount: string;
  rating: number;
  startingPrice: number;
  iconKey:
    | 'palette'
    | 'message'
    | 'code'
    | 'clapperboard'
    | 'camera'
    | 'video'
    | 'pen'
    | 'trending';
  accentBg: string;
  accentColor: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  client: string;
  year: string;
  summary: string;
  palette: [string, string];
}

export interface TalentReview {
  id: string;
  author: string;
  company: string;
  rating: number;
  date: string;
  comment: string;
}

export interface TalentProfile {
  id: string;
  name: string;
  role: string;
  categoryId: string;
  city: string;
  country: string;
  countryCode: CountryCode;
  rating: number;
  reviewsCount: number;
  verified: boolean;
  avatar: string;
  startingPrice: number;
  responseTime: string;
  completedMissions: number;
  availability: string;
  bio: string;
  skills: string[];
  honoreeTag?: string;
  honoreeQuote?: string;
  portfolio: PortfolioProject[];
  reviews: TalentReview[];
}

export interface CountryStats {
  code: CountryCode;
  name: string;
  talentsCount: string;
  featuredCities: string;
}

export interface MissionItem {
  id: string;
  title: string;
  company: string;
  city: string;
  countryCode: CountryCode;
  categoryId: string;
  categoryLabel: string;
  budgetMin: number;
  budgetMax: number;
  duration: string;
  postedAt: string;
  applicantsCount: number;
  remote: boolean;
  description: string;
  requirements: string[];
}

export interface CourseItem {
  id: string;
  title: string;
  instructor: string;
  instructorRole: string;
  category: string;
  duration: string;
  lessonsCount: number;
  level: 'Débutant' | 'Intermédiaire' | 'Avancé';
  priceFcfa: number;
  rating: number;
  studentsCount: number;
  accentFrom: string;
  accentTo: string;
  syllabus: string[];
}

export interface PricingTier {
  id: string;
  name: string;
  audience: string;
  monthlyFcfa: number;
  annualFcfa: number;
  highlight?: boolean;
  ctaLabel: string;
  features: string[];
}

export const HERO_AFRICA_IMAGE =
  '/src/assets/images/hero_africa_creatives_1797111965251.jpg';

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'graphiste',
    title: 'Graphiste',
    prosCount: '3 256 pros',
    rating: 4.8,
    startingPrice: 15000,
    iconKey: 'palette',
    accentBg: '#FFF4E8',
    accentColor: '#FF7A00',
  },
  {
    id: 'community-manager',
    title: 'Community Manager',
    prosCount: '2 841 pros',
    rating: 4.7,
    startingPrice: 20000,
    iconKey: 'message',
    accentBg: '#EDF4FF',
    accentColor: '#1D63FF',
  },
  {
    id: 'developpeur-web',
    title: 'Développeur Web',
    prosCount: '2 913 pros',
    rating: 4.9,
    startingPrice: 50000,
    iconKey: 'code',
    accentBg: '#FFF3EC',
    accentColor: '#F96B1C',
  },
  {
    id: 'monteur-video',
    title: 'Monteur vidéo',
    prosCount: '2 127 pros',
    rating: 4.9,
    startingPrice: 25000,
    iconKey: 'clapperboard',
    accentBg: '#F0F1FF',
    accentColor: '#4F46E5',
  },
  {
    id: 'photographe',
    title: 'Photographe',
    prosCount: '1 982 pros',
    rating: 4.7,
    startingPrice: 25000,
    iconKey: 'camera',
    accentBg: '#EBF8FA',
    accentColor: '#0E7490',
  },
  {
    id: 'videaste',
    title: 'Vidéaste',
    prosCount: '1 654 pros',
    rating: 4.6,
    startingPrice: 30000,
    iconKey: 'video',
    accentBg: '#FFF1EE',
    accentColor: '#EA580C',
  },
  {
    id: 'copywriter',
    title: 'Copywriter',
    prosCount: '1 432 pros',
    rating: 4.8,
    startingPrice: 15000,
    iconKey: 'pen',
    accentBg: '#EFF5FF',
    accentColor: '#2563EB',
  },
  {
    id: 'expert-marketing',
    title: 'Expert Marketing',
    prosCount: '1 876 pros',
    rating: 4.7,
    startingPrice: 25000,
    iconKey: 'trending',
    accentBg: '#ECFDF3',
    accentColor: '#16A34A',
  },
];

export const TALENTS: TalentProfile[] = [
  {
    id: 'aicha-k',
    name: 'Aïcha K.',
    role: 'Graphiste',
    categoryId: 'graphiste',
    city: 'Abidjan',
    country: "Côte d'Ivoire",
    countryCode: 'CI',
    rating: 4.9,
    reviewsCount: 128,
    verified: true,
    avatar: '/src/assets/images/talent_aicha_1797111965146.jpg',
    startingPrice: 18000,
    responseTime: 'Répond en 1h',
    completedMissions: 142,
    availability: 'Disponible cette semaine',
    bio: "Directrice artistique et graphiste de marque basée à Abidjan. J'accompagne les startups fintech, marques cosmétiques et institutions africaines dans la création d'identités visuelles mémorables et de systèmes design cohérents.",
    skills: [
      'Identité visuelle',
      'Figma',
      'Adobe Illustrator',
      'Packaging',
      'Direction artistique',
    ],
    honoreeTag: 'Graphiste',
    honoreeQuote:
      'Pour la finesse de ses identités visuelles et sa constance auprès des startups ivoiriennes.',
    portfolio: [
      {
        id: 'p1',
        title: 'Refonte identité KoraPay',
        client: 'KoraPay Abidjan',
        year: '2026',
        summary: 'Charte graphique complète, iconographie et kit social media.',
        palette: ['#0E2A6E', '#FF7A00'],
      },
      {
        id: 'p2',
        title: 'Packaging Karité Or',
        client: 'Maison Karité CI',
        year: '2025',
        summary: 'Gamme de 6 coffrets cosmétiques haut de gamme export.',
        palette: ['#7C3A16', '#F4C47C'],
      },
    ],
    reviews: [
      {
        id: 'r1',
        author: 'Sébastien Kouadio',
        company: 'Lagune Tech',
        rating: 5,
        date: 'Il y a 2 semaines',
        comment:
          'Travail remarquable sur notre nouvelle marque. Livraison avant échéance et échanges très fluides.',
      },
      {
        id: 'r2',
        author: 'Nadia Bamba',
        company: 'Atelier Solia',
        rating: 4.9,
        date: 'Il y a 1 mois',
        comment:
          'Aïcha a saisi notre vision dès la première proposition. Nos ventes en boutique ont bondi.',
      },
    ],
  },
  {
    id: 'mohamed-d',
    name: 'Mohamed D.',
    role: 'Développeur Web',
    categoryId: 'developpeur-web',
    city: 'Dakar',
    country: 'Sénégal',
    countryCode: 'SN',
    rating: 4.9,
    reviewsCount: 96,
    verified: true,
    avatar: '/src/assets/images/talent_mohamed_1797111965038.jpg',
    startingPrice: 55000,
    responseTime: 'Répond en 2h',
    completedMissions: 89,
    availability: 'Disponible immédiatement',
    bio: 'Développeur Full-Stack React, React Native & Node.js à Dakar. Spécialisé dans les plateformes e-commerce intégrant Mobile Money (Wave, Orange Money) et les applications SaaS rapides.',
    skills: [
      'React & React Native',
      'TypeScript',
      'Node.js',
      'Intégration Wave / OM',
      'Architecture API',
    ],
    honoreeTag: 'Développeur Web',
    honoreeQuote:
      "Pour son expertise technique sur les plateformes mobiles à fort trafic en Afrique de l'Ouest.",
    portfolio: [
      {
        id: 'p3',
        title: 'App Livraison TerangaGo',
        client: 'Teranga Logistics',
        year: '2026',
        summary: 'Application mobile React Native avec suivi temps réel et paiement Wave.',
        palette: ['#0B2358', '#1D63FF'],
      },
      {
        id: 'p4',
        title: 'Portail Billetterie Dakar Live',
        client: 'Dakar Culture',
        year: '2025',
        summary: 'Plateforme web haute disponibilité traitant 12 000 billets/jour.',
        palette: ['#0F172A', '#0EA5E9'],
      },
    ],
    reviews: [
      {
        id: 'r3',
        author: 'Cheikh Ndiaye',
        company: 'SunuMarket',
        rating: 5,
        date: 'Il y a 10 jours',
        comment:
          'Code propre, architecture solide et excellente communication tout au long du sprint.',
      },
    ],
  },
  {
    id: 'grace-m',
    name: 'Grace M.',
    role: 'Community Manager',
    categoryId: 'community-manager',
    city: 'Douala',
    country: 'Cameroun',
    countryCode: 'CM',
    rating: 4.8,
    reviewsCount: 74,
    verified: true,
    avatar: '/src/assets/images/talent_grace_1797111966237.jpg',
    startingPrice: 22000,
    responseTime: 'Répond en 30 min',
    completedMissions: 78,
    availability: 'Disponible dès lundi',
    bio: 'Stratège social media et Community Manager à Douala. Je transforme vos comptes Instagram, TikTok et LinkedIn en communautés engagées génératrices de clients qualifiés.',
    skills: [
      'Stratégie éditoriale',
      'Meta Ads',
      'TikTok & Reels',
      'Modération & CRM',
      'Reporting KPI',
    ],
    portfolio: [
      {
        id: 'p5',
        title: 'Campagne Lancement Mboa Café',
        client: 'Mboa Roasters',
        year: '2026',
        summary: '+28 000 abonnés organiques en 90 jours et taux d’engagement à 6,8%.',
        palette: ['#1D4ED8', '#38BDF8'],
      },
    ],
    reviews: [
      {
        id: 'r4',
        author: 'Pauline Mbarga',
        company: 'KamerStyle',
        rating: 4.9,
        date: 'Il y a 3 semaines',
        comment:
          'Grace maîtrise parfaitement les codes des réseaux en Afrique francophone. Très réactive !',
      },
    ],
  },
  {
    id: 'kevin-b',
    name: 'Kevin B.',
    role: 'Monteur vidéo',
    categoryId: 'monteur-video',
    city: 'Cotonou',
    country: 'Bénin',
    countryCode: 'BJ',
    rating: 4.8,
    reviewsCount: 82,
    verified: true,
    avatar: '/src/assets/images/talent_kevin_1797111966874.jpg',
    startingPrice: 25000,
    responseTime: 'Répond en 1h',
    completedMissions: 114,
    availability: 'Disponible cette semaine',
    bio: 'Monteur vidéo, étalonneur DaVinci Resolve et réalisateur publicitaire basé à Cotonou. Je conçois des films de marque, publicités digitales et formats courts percutants.',
    skills: [
      'DaVinci Resolve',
      'Premiere Pro',
      'Motion Design',
      'Étalonnage cinéma',
      'Sound Design',
    ],
    honoreeTag: 'Vidéaste',
    honoreeQuote: 'Pour son talent exceptionnel et son professionnalisme.',
    portfolio: [
      {
        id: 'p6',
        title: 'Spot TV & Digital Bénin Innovation',
        client: 'Hub Cotonou',
        year: '2026',
        summary: 'Film institutionnel 90s tourné en 4K RAW et décliné en 6 capsules sociales.',
        palette: ['#1F2937', '#F59E0B'],
      },
      {
        id: 'p7',
        title: 'Documentaire Artisans de Ouidah',
        client: 'Fondation Patrimoine',
        year: '2025',
        summary: 'Court-métrage documentaire sélectionné dans 3 festivals africains.',
        palette: ['#0B1736', '#FF7A00'],
      },
    ],
    reviews: [
      {
        id: 'r5',
        author: 'Hervé Dossou',
        company: 'Africom Studio',
        rating: 5,
        date: 'Il y a 5 jours',
        comment:
          'Sens du rythme incroyable et étalonnage digne du cinéma. Notre spot a dépassé 400k vues.',
      },
    ],
  },
  {
    id: 'issa-t',
    name: 'Issa T.',
    role: 'Photographe',
    categoryId: 'photographe',
    city: 'Ouagadougou',
    country: 'Burkina Faso',
    countryCode: 'BF',
    rating: 4.7,
    reviewsCount: 63,
    verified: true,
    avatar: '/src/assets/images/talent_issa_1797111967379.jpg',
    startingPrice: 25000,
    responseTime: 'Répond en 3h',
    completedMissions: 67,
    availability: 'Disponible sur rendez-vous',
    bio: 'Photographe corporate, mode et événementiel à Ouagadougou. Je réalise des reportages lumineux, portraits dirigeants et packshots e-commerce prêts pour l’impression et le web.',
    skills: [
      'Portrait corporate',
      'Packshot produit',
      'Reportage événementiel',
      'Retouche Lightroom',
      'Studio mobile',
    ],
    portfolio: [
      {
        id: 'p8',
        title: 'Campagne Mode Faso Dan Fani',
        client: 'Atelier Zama',
        year: '2026',
        summary: 'Série éditoriale de 40 clichés en lumière naturelle et studio.',
        palette: ['#1E293B', '#14B8A6'],
      },
    ],
    reviews: [
      {
        id: 'r6',
        author: 'Salif Ouédraogo',
        company: 'Faso Invest',
        rating: 4.8,
        date: 'Il y a 1 mois',
        comment:
          'Professionnalisme exemplaire lors de notre forum annuel. Photos livrées sous 24h.',
      },
    ],
  },
  {
    id: 'fatou-s',
    name: 'Fatou S.',
    role: 'Copywriter',
    categoryId: 'copywriter',
    city: 'Dakar',
    country: 'Sénégal',
    countryCode: 'SN',
    rating: 4.9,
    reviewsCount: 54,
    verified: true,
    avatar: '/src/assets/images/talent_aicha_1797111965146.jpg',
    startingPrice: 15000,
    responseTime: 'Répond en 1h',
    completedMissions: 61,
    availability: 'Disponible immédiatement',
    bio: 'Copywriter et rédactrice SEO bilingue (FR/EN). J’aide les marques africaines à convertir grâce à des pages de vente claires, newsletters engageantes et scripts publicitaires.',
    skills: [
      'Copywriting conversion',
      'Rédaction SEO',
      'Brand Storytelling',
      'Email Marketing',
      'Scripts vidéo',
    ],
    portfolio: [
      {
        id: 'p9',
        title: 'Séquences Email Lancement SaaS',
        client: 'PayDakar',
        year: '2026',
        summary: 'Taux d’ouverture moyen de 44% sur 8 campagnes d’onboarding.',
        palette: ['#1E3A8A', '#3B82F6'],
      },
    ],
    reviews: [
      {
        id: 'r7',
        author: 'Mamadou Fall',
        company: 'PayDakar',
        rating: 5,
        date: 'Il y a 2 semaines',
        comment: 'Plume précise et orientée résultats. Nos conversions ont augmenté de 32%.',
      },
    ],
  },
  {
    id: 'yao-k',
    name: 'Yao K.',
    role: 'Expert Marketing',
    categoryId: 'expert-marketing',
    city: 'Abidjan',
    country: "Côte d'Ivoire",
    countryCode: 'CI',
    rating: 4.8,
    reviewsCount: 71,
    verified: true,
    avatar: '/src/assets/images/talent_mohamed_1797111965038.jpg',
    startingPrice: 30000,
    responseTime: 'Répond en 2h',
    completedMissions: 83,
    availability: 'Disponible cette semaine',
    bio: 'Consultant Growth & Acquisition digitale. Spécialisé dans le pilotage Google Ads, Meta Ads et tunnels de conversion pour PME et marques en croissance.',
    skills: [
      'Google Ads',
      'Meta Ads',
      'Analytics & Tracking',
      'Funnel CRO',
      'Stratégie Go-To-Market',
    ],
    portfolio: [
      {
        id: 'p10',
        title: 'Acquisition E-commerce Abidjan',
        client: 'IvoiriShop',
        year: '2026',
        summary: 'ROAS moyen de 4,6x sur 6 mois avec réduction du CPA de 38%.',
        palette: ['#14532D', '#22C55E'],
      },
    ],
    reviews: [
      {
        id: 'r8',
        author: 'Koffi Yao',
        company: 'IvoiriShop',
        rating: 4.8,
        date: 'Il y a 3 semaines',
        comment: 'Reporting transparent chaque semaine et rentabilité au rendez-vous.',
      },
    ],
  },
];

export const COUNTRIES: CountryStats[] = [
  {
    code: 'CI',
    name: "Côte d'Ivoire",
    talentsCount: '2 856 talents',
    featuredCities: 'Abidjan, Bouaké, San-Pédro',
  },
  {
    code: 'SN',
    name: 'Sénégal',
    talentsCount: '2 214 talents',
    featuredCities: 'Dakar, Thiès, Saint-Louis',
  },
  {
    code: 'CM',
    name: 'Cameroun',
    talentsCount: '1 908 talents',
    featuredCities: 'Douala, Yaoundé, Bafoussam',
  },
  {
    code: 'BJ',
    name: 'Bénin',
    talentsCount: '1 356 talents',
    featuredCities: 'Cotonou, Porto-Novo, Parakou',
  },
  {
    code: 'BF',
    name: 'Burkina Faso',
    talentsCount: '1 123 talents',
    featuredCities: 'Ouagadougou, Bobo-Dioulasso',
  },
];

export const MISSIONS: MissionItem[] = [
  {
    id: 'm1',
    title: 'Identité visuelle & charte graphique pour néobanque mobile',
    company: 'WariPulse Fintech',
    city: 'Abidjan',
    countryCode: 'CI',
    categoryId: 'graphiste',
    categoryLabel: 'Graphiste',
    budgetMin: 250000,
    budgetMax: 450000,
    duration: '3 semaines',
    postedAt: 'Il y a 3 heures',
    applicantsCount: 9,
    remote: true,
    description:
      'Nous lançons une application de paiement instantané en Afrique de l’Ouest et recherchons un(e) graphiste senior pour concevoir notre logo, palette, typographie et kit de lancement digital.',
    requirements: [
      'Portfolio solide en branding tech / fintech',
      'Livraison des fichiers sources Figma & Illustrator',
      'Disponibilité pour 2 points visio par semaine',
    ],
  },
  {
    id: 'm2',
    title: 'Développement application mobile React Native de livraison locale',
    company: 'Dakar Express',
    city: 'Dakar',
    countryCode: 'SN',
    categoryId: 'developpeur-web',
    categoryLabel: 'Développeur Web',
    budgetMin: 600000,
    budgetMax: 1100000,
    duration: '6 semaines',
    postedAt: 'Il y a 5 heures',
    applicantsCount: 14,
    remote: true,
    description:
      'Conception du front-end mobile (iOS & Android) avec animations fluides, suivi livreur sur carte et intégration API REST existante.',
    requirements: [
      'Maîtrise React Native & TypeScript',
      'Expérience avec paiements mobiles locaux',
      'Code testé et documenté',
    ],
  },
  {
    id: 'm3',
    title: 'Montage de 12 Reels & YouTube Shorts pour marque cosmétique',
    company: 'Éclat Botanique',
    city: 'Cotonou',
    countryCode: 'BJ',
    categoryId: 'monteur-video',
    categoryLabel: 'Monteur vidéo',
    budgetMin: 150000,
    budgetMax: 240000,
    duration: '2 semaines',
    postedAt: 'Hier',
    applicantsCount: 11,
    remote: true,
    description:
      'Montage dynamique avec sous-titrage soigné, sound design et étalonnage lumineux à partir de rushs 4K déjà tournés en studio.',
    requirements: [
      'Premiere Pro ou DaVinci Resolve',
      'Rythme adapté aux formats courts Instagram/TikTok',
      'Première version livrée sous 72h',
    ],
  },
  {
    id: 'm4',
    title: 'Gestion Community Management mensuelle (Instagram, TikTok, LinkedIn)',
    company: 'Mboa Mobility',
    city: 'Douala',
    countryCode: 'CM',
    categoryId: 'community-manager',
    categoryLabel: 'Community Manager',
    budgetMin: 180000,
    budgetMax: 300000,
    duration: 'Mission récurrente',
    postedAt: 'Il y a 2 jours',
    applicantsCount: 17,
    remote: true,
    description:
      'Calendrier éditorial mensuel, création de visuels/carrousels, animation de la communauté et reporting mensuel des performances.',
    requirements: [
      'Orthographe irréprochable en français',
      'Expérience prouvée en croissance organique',
      'Maîtrise de Meta Business Suite',
    ],
  },
  {
    id: 'm5',
    title: 'Shooting produit & portraits équipe dirigeante (2 jours)',
    company: 'Solaire Faso',
    city: 'Ouagadougou',
    countryCode: 'BF',
    categoryId: 'photographe',
    categoryLabel: 'Photographe',
    budgetMin: 200000,
    budgetMax: 320000,
    duration: '2 jours sur site',
    postedAt: 'Il y a 3 jours',
    applicantsCount: 6,
    remote: false,
    description:
      'Couverture photographique de nos installations solaires et portraits corporate de 12 collaborateurs dans nos locaux à Ouagadougou.',
    requirements: [
      'Matériel pro plein format + éclairage studio',
      'Retouche colorimétrique incluse',
      'Déplacement à Ouagadougou',
    ],
  },
];

export const COURSES: CourseItem[] = [
  {
    id: 'c1',
    title: 'Branding & Identité Visuelle pour Marques Africaines',
    instructor: 'Aïcha K.',
    instructorRole: 'Directrice Artistique · Abidjan',
    category: 'Design Graphique',
    duration: '12h 30min',
    lessonsCount: 28,
    level: 'Intermédiaire',
    priceFcfa: 25000,
    rating: 4.9,
    studentsCount: 1240,
    accentFrom: '#FF7A00',
    accentTo: '#E04800',
    syllabus: [
      'Brief client et positionnement stratégique',
      'Construction d’un logotype mémorable sur grille',
      'Système typographique et palette accessible',
      'Présentation client & facturation en FCFA / EUR',
    ],
  },
  {
    id: 'c2',
    title: 'Montage Cinéma & Étalonnage Pro sur DaVinci Resolve',
    instructor: 'Kevin B.',
    instructorRole: 'Réalisateur & Monteur · Cotonou',
    category: 'Vidéo & Montage',
    duration: '15h 00min',
    lessonsCount: 34,
    level: 'Intermédiaire',
    priceFcfa: 30000,
    rating: 4.9,
    studentsCount: 980,
    accentFrom: '#1D63FF',
    accentTo: '#091E5A',
    syllabus: [
      'Workflow professionnel et organisation des rushs 4K',
      'Rythme narratif et transitions invisibles',
      'Étalonnage des peaux sombres & LUT cinéma',
      'Sound design immersif et export multi-plateformes',
    ],
  },
  {
    id: 'c3',
    title: 'React Native & Design Systems : Apps Mobiles Fluides',
    instructor: 'Mohamed D.',
    instructorRole: 'Lead Mobile Engineer · Dakar',
    category: 'Développement',
    duration: '18h 45min',
    lessonsCount: 42,
    level: 'Avancé',
    priceFcfa: 45000,
    rating: 4.8,
    studentsCount: 860,
    accentFrom: '#0F2557',
    accentTo: '#1D63FF',
    syllabus: [
      'Architecture modulaire Expo & Navigation fluide',
      'Animations 60fps avec Reanimated & Gesture Handler',
      'Intégration API sécurisée & mode hors-ligne',
      'Déploiement App Store & Google Play',
    ],
  },
  {
    id: 'c4',
    title: 'Stratégie Social Media & Acquisition Client Organique',
    instructor: 'Grace M.',
    instructorRole: 'Social Media Lead · Douala',
    category: 'Marketing Digital',
    duration: '9h 15min',
    lessonsCount: 22,
    level: 'Débutant',
    priceFcfa: 18000,
    rating: 4.8,
    studentsCount: 1510,
    accentFrom: '#0E7490',
    accentTo: '#1D63FF',
    syllabus: [
      'Audit de compte et ligne éditoriale rentable',
      'Création de contenus courts à forte rétention',
      'Publicité Meta Ads à petit budget',
      'Automatisation du reporting client',
    ],
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'creatif-free',
    name: 'Créatif Découverte',
    audience: 'Idéal pour démarrer et décrocher vos premières missions',
    monthlyFcfa: 0,
    annualFcfa: 0,
    ctaLabel: 'Créer mon profil gratuit',
    features: [
      'Profil créatif public + jusqu’à 5 projets portfolio',
      'Accès aux offres de missions publiées',
      '5 candidatures incluses par mois',
      'Messagerie sécurisée avec les clients',
      'Paiement sécurisé (Mobile Money & carte)',
    ],
  },
  {
    id: 'creatif-pro',
    name: 'Créatif Pro',
    audience: 'Pour les freelances ambitieux qui veulent multiplier leurs revenus',
    monthlyFcfa: 9900,
    annualFcfa: 7900,
    highlight: true,
    ctaLabel: 'Passer en Créatif Pro',
    features: [
      'Badge Profil Vérifié prioritaire dans les recherches',
      'Portfolio illimité haute définition (images & vidéos)',
      'Candidatures illimitées sur toutes les missions',
      'Commission réduite à 5% sur vos factures',
      'Accès inclus aux ateliers mensuels & outils IA',
    ],
  },
  {
    id: 'entreprise',
    name: 'Entreprise & Agence',
    audience: 'Recrutez et pilotez vos équipes créatives sans friction',
    monthlyFcfa: 29000,
    annualFcfa: 23000,
    ctaLabel: 'Démarrer avec mon équipe',
    features: [
      'Publication illimitée de missions & briefs',
      'Accès direct aux profils vérifiés dans 15+ pays',
      'Accompagnement dédié par un chargé de compte',
      'Facturation consolidée & contrats automatisés',
      'Espace multi-utilisateurs (jusqu’à 10 membres)',
    ],
  },
];

export function formatFcfa(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} FCFA`;
}

export const DEFAULT_USER_AVATAR =
  '/src/assets/images/avatar_dene_1797115365436.jpg';

export interface DashboardProject {
  id: string;
  title: string;
  client: string;
  status: 'En cours' | 'En révision' | 'Nouveau';
  progress: number;
  deadline: string;
  image: string;
  budgetFcfa: number;
}

export interface DashboardRecommendedMission {
  id: string;
  title: string;
  location: string;
  tags: string[];
  budgetLabel: string;
  accentColor: string;
  iconKey: 'palette' | 'social' | 'web';
}

export interface DashboardTask {
  id: string;
  title: string;
  dueLabel: string;
  completed: boolean;
}

export interface DashboardEvent {
  id: string;
  month: string;
  day: string;
  title: string;
  time: string;
  location: string;
  online?: boolean;
}

export interface RevenuePoint {
  label: string;
  dateLabel: string;
  value: number;
}

export interface DashboardMessage {
  id: string;
  sender: string;
  company: string;
  avatar: string;
  preview: string;
  time: string;
  unread: boolean;
  thread: { from: 'client' | 'me'; text: string; time: string }[];
}

export const DASHBOARD_PROJECTS: DashboardProject[] = [
  {
    id: 'dp-1',
    title: 'Identité visuelle Glow Beauty',
    client: 'Glow Beauty',
    status: 'En cours',
    progress: 75,
    deadline: '25 Mai 2026',
    image: '/src/assets/images/project_glow_beauty_1797115363188.jpg',
    budgetFcfa: 185000,
  },
  {
    id: 'dp-2',
    title: 'Gestion réseaux sociaux TechnoLab CI',
    client: 'TechnoLab CI',
    status: 'En cours',
    progress: 60,
    deadline: '30 Mai 2026',
    image: '/src/assets/images/project_technolab_ci_1797115363653.jpg',
    budgetFcfa: 220000,
  },
  {
    id: 'dp-3',
    title: 'Flyer promotionnel Burger House',
    client: 'Burger House',
    status: 'En révision',
    progress: 90,
    deadline: '18 Mai 2026',
    image: '/src/assets/images/project_burger_house_1797115364249.jpg',
    budgetFcfa: 85000,
  },
  {
    id: 'dp-4',
    title: 'Montage vidéo Event Pro',
    client: 'Event Pro',
    status: 'Nouveau',
    progress: 25,
    deadline: '05 Juin 2026',
    image: '/src/assets/images/project_event_pro_1797115364393.jpg',
    budgetFcfa: 160000,
  },
];

export const DASHBOARD_RECOMMENDED_MISSIONS: DashboardRecommendedMission[] = [
  {
    id: 'drm-1',
    title: 'Création de logo pour salon de coiffure',
    location: "Abidjan, Côte d'Ivoire",
    tags: ['Logo', 'Branding'],
    budgetLabel: '80 000 - 120 000 FCFA',
    accentColor: '#FF7A00',
    iconKey: 'palette',
  },
  {
    id: 'drm-2',
    title: 'Gestion des réseaux sociaux',
    location: 'Dakar, Sénégal',
    tags: ['Community Manager', 'Stratégie'],
    budgetLabel: '150 000 - 250 000 FCFA',
    accentColor: '#1D63FF',
    iconKey: 'social',
  },
  {
    id: 'drm-3',
    title: 'Conception site vitrine',
    location: 'Lomé, Togo',
    tags: ['Web Design', 'WordPress'],
    budgetLabel: '200 000 - 350 000 FCFA',
    accentColor: '#10B981',
    iconKey: 'web',
  },
];

export const DASHBOARD_TASKS: DashboardTask[] = [
  {
    id: 'dt-1',
    title: 'Finaliser le projet Glow Beauty',
    dueLabel: '25 Mai 2026',
    completed: false,
  },
  {
    id: 'dt-2',
    title: 'Répondre à 3 nouvelles missions',
    dueLabel: "Aujourd'hui",
    completed: false,
  },
  {
    id: 'dt-3',
    title: 'Envoyer la facture TechnoLab CI',
    dueLabel: '21 Mai 2026',
    completed: true,
  },
  {
    id: 'dt-4',
    title: 'Mettre à jour mon portfolio',
    dueLabel: '23 Mai 2026',
    completed: false,
  },
];

export const DASHBOARD_EVENTS: DashboardEvent[] = [
  {
    id: 'de-1',
    month: 'MAI',
    day: '24',
    title: 'Webinaire : Booster son activité en tant que créatif',
    time: '15:00 - 16:30',
    location: 'En ligne',
    online: true,
  },
  {
    id: 'de-2',
    month: 'MAI',
    day: '30',
    title: 'Atelier : Canva pour les pros',
    time: '10:00 - 13:00',
    location: 'Abidjan, Cocody',
    online: false,
  },
];

export const DASHBOARD_REVENUE_SERIES: Record<'month' | 'quarter' | 'year', RevenuePoint[]> = {
  month: [
    { label: '1 Mai', dateLabel: '1 Mai', value: 48000 },
    { label: '', dateLabel: '3 Mai', value: 72000 },
    { label: '5 Mai', dateLabel: '5 Mai', value: 65000 },
    { label: '', dateLabel: '7 Mai', value: 145000 },
    { label: '', dateLabel: '9 Mai', value: 112000 },
    { label: '10 Mai', dateLabel: '10 Mai', value: 228000 },
    { label: '', dateLabel: '12 Mai', value: 175000 },
    { label: '15 Mai', dateLabel: '15 Mai', value: 118000 },
    { label: '', dateLabel: '18 Mai', value: 152000 },
    { label: '20 Mai', dateLabel: '20 Mai', value: 240000 },
    { label: '', dateLabel: '22 Mai', value: 142000 },
    { label: '25 Mai', dateLabel: '25 Mai', value: 215000 },
    { label: '', dateLabel: '28 Mai', value: 278000 },
    { label: '31 Mai', dateLabel: '31 Mai', value: 365000 },
  ],
  quarter: [
    { label: 'Mar', dateLabel: '15 Mars', value: 185000 },
    { label: '', dateLabel: '30 Mars', value: 210000 },
    { label: 'Avr', dateLabel: '10 Avr', value: 245000 },
    { label: '', dateLabel: '25 Avr', value: 290000 },
    { label: 'Mai', dateLabel: '10 Mai', value: 265000 },
    { label: '31 Mai', dateLabel: '31 Mai', value: 365000 },
  ],
  year: [
    { label: 'Jan', dateLabel: 'Janvier', value: 140000 },
    { label: 'Fév', dateLabel: 'Février', value: 195000 },
    { label: 'Mar', dateLabel: 'Mars', value: 230000 },
    { label: 'Avr', dateLabel: 'Avril', value: 275000 },
    { label: 'Mai', dateLabel: 'Mai', value: 320000 },
    { label: 'Juin', dateLabel: 'Juin (prév.)', value: 385000 },
  ],
};

export const DASHBOARD_REVENUE_BREAKDOWN = [
  { label: 'Graphisme', percent: 45, amount: 144000, color: '#1D63FF' },
  { label: 'Branding', percent: 25, amount: 80000, color: '#FF7A00' },
  { label: 'Social Media', percent: 15, amount: 48000, color: '#16A34A' },
  { label: 'Autres', percent: 15, amount: 48000, color: '#8B5CF6' },
];

export const DASHBOARD_MESSAGES: DashboardMessage[] = [
  {
    id: 'msg-1',
    sender: 'Aminata Coulibaly',
    company: 'Glow Beauty',
    avatar: '/src/assets/images/talent_aicha_1797111965146.jpg',
    preview: 'Super pour la palette rose poudré ! On valide les 3 flacons.',
    time: '14:22',
    unread: true,
    thread: [
      { from: 'client', text: 'Bonjour Dene ! Nous venons de découvrir la maquette Glow Beauty.', time: '14:15' },
      { from: 'me', text: 'Bonjour Aminata ! Ravi que cela vous plaise, je peux ajuster les dorures si besoin.', time: '14:19' },
      { from: 'client', text: 'Super pour la palette rose poudré ! On valide les 3 flacons.', time: '14:22' },
    ],
  },
  {
    id: 'msg-2',
    sender: 'Sébastien Kouadio',
    company: 'TechnoLab CI',
    avatar: '/src/assets/images/talent_mohamed_1797111965038.jpg',
    preview: 'Le calendrier éditorial de Juin est prêt à être validé.',
    time: '11:48',
    unread: true,
    thread: [
      { from: 'client', text: 'Bonjour Dene, merci pour la facture envoyée ce matin.', time: '11:40' },
      { from: 'client', text: 'Le calendrier éditorial de Juin est prêt à être validé.', time: '11:48' },
    ],
  },
  {
    id: 'msg-3',
    sender: 'Hervé Dossou',
    company: 'Event Pro',
    avatar: '/src/assets/images/talent_kevin_1797111966874.jpg',
    preview: 'Les rushs 4K du gala sont disponibles sur le lien partagé.',
    time: 'Hier',
    unread: false,
    thread: [
      { from: 'client', text: 'Les rushs 4K du gala sont disponibles sur le lien partagé.', time: 'Hier' },
      { from: 'me', text: 'Bien reçu Hervé ! Je démarre le dérushage dès demain matin.', time: 'Hier' },
    ],
  },
];
