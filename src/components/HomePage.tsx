import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  Search,
  ArrowRight,
  Users,
  Building2,
  Briefcase,
  Palette,
  MessageSquare,
  Code2,
  Clapperboard,
  Camera,
  Video,
  PenTool,
  TrendingUp,
  Star,
  ChevronLeft,
  ChevronRight,
  FilePlus2,
  CheckCircle2,
  MonitorCheck,
  UserPlus,
  Images,
  ClipboardCheck,
  BarChart3,
  ShieldCheck,
  Sparkles,
  MessageCircle,
  Headphones,
  Crown,
} from 'lucide-react';
import {
  CATEGORIES,
  COUNTRIES,
  CountryCode,
  HERO_AFRICA_IMAGE,
  TALENTS,
  TalentProfile,
  formatFcfa,
} from '../data/creativhubData';
import { CountryFlag } from './CountryFlag';
import { TalentCard } from './TalentCard';
import { TiltCard } from './TiltCard';

interface HomePageProps {
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onSelectTalent: (talent: TalentProfile) => void;
  onExploreTalents: (filters?: { query?: string; categoryId?: string; countryCode?: CountryCode }) => void;
  onOpenAuth: (mode: 'login' | 'signup', presetRole?: 'creatif' | 'entreprise') => void;
}

const CATEGORY_ICONS = {
  palette: Palette,
  message: MessageSquare,
  code: Code2,
  clapperboard: Clapperboard,
  camera: Camera,
  video: Video,
  pen: PenTool,
  trending: TrendingUp,
};

const BUSINESS_STEPS = [
  {
    num: '1.',
    label: 'Publiez votre besoin',
    detail: 'Décrivez votre projet, votre budget en FCFA et vos délais en 2 minutes.',
    icon: FilePlus2,
  },
  {
    num: '2.',
    label: 'Recevez des propositions',
    detail: 'Comparez rapidement les portfolios et tarifs des créatifs disponibles.',
    icon: Users,
  },
  {
    num: '3.',
    label: 'Choisissez le professionnel',
    detail: 'Sélectionnez le profil vérifié qui correspond le mieux à votre vision.',
    icon: CheckCircle2,
  },
  {
    num: '4.',
    label: 'Suivez votre projet',
    detail: 'Échangez, validez les livrables et réglez en toute sécurité.',
    icon: MonitorCheck,
  },
];

const CREATIVE_STEPS = [
  {
    num: '1.',
    label: 'Créez votre profil',
    detail: 'Présentez vos spécialités, votre ville et votre tarif de départ.',
    icon: UserPlus,
  },
  {
    num: '2.',
    label: 'Présentez votre portfolio',
    detail: 'Ajoutez vos meilleures réalisations pour convaincre les recruteurs.',
    icon: Images,
  },
  {
    num: '3.',
    label: 'Recevez des missions',
    detail: 'Postulez aux briefs publiés ou recevez des demandes directes.',
    icon: ClipboardCheck,
  },
  {
    num: '4.',
    label: 'Développez votre activité',
    detail: 'Encaissez via Wave, Orange Money, MoMo ou carte et fidélisez vos clients.',
    icon: BarChart3,
  },
];

const QUICK_SEARCH_CHIPS = [
  { label: 'Graphiste', categoryId: 'graphiste' },
  { label: 'Développeur', categoryId: 'dev' },
  { label: 'Monteur vidéo', categoryId: 'montage' },
  { label: 'Community Manager', categoryId: 'cm' },
];

const WHY_FEATURES = [
  {
    icon: ShieldCheck,
    title: 'Profils vérifiés',
    description: 'Des professionnels contrôlés pour plus de confiance.',
  },
  {
    icon: Briefcase,
    title: 'Portfolios professionnels',
    description: 'Mettez en valeur vos compétences et réalisations.',
  },
  {
    icon: Sparkles,
    title: 'IA intégrée',
    description: 'Des outils intelligents pour booster votre productivité.',
  },
  {
    icon: MessageCircle,
    title: 'Messagerie sécurisée',
    description: 'Échangez en toute sécurité avec vos clients.',
  },
  {
    icon: Headphones,
    title: 'Support client',
    description: 'Une équipe disponible pour vous accompagner à chaque étape.',
  },
  {
    icon: Users,
    title: 'Communauté',
    description: 'Rejoignez une communauté active de créatifs.',
  },
];

const AnimatedCount: React.FC<{ target: number; prefix?: string; durationMs?: number }> = ({
  target,
  prefix = '+',
  durationMs = 1100,
}) => {
  const [value, setValue] = useState(0);

  React.useEffect(() => {
    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, durationMs]);

  return (
    <>
      {prefix}
      {value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}
    </>
  );
};

export const HomePage: React.FC<HomePageProps> = ({
  favorites,
  onToggleFavorite,
  onSelectTalent,
  onExploreTalents,
  onOpenAuth,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [spotlightPaused, setSpotlightPaused] = useState(false);
  const [howTab, setHowTab] = useState<'entreprise' | 'creatif'>('entreprise');
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const [activeCarouselIdx, setActiveCarouselIdx] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  // Interactive 3D Hero Parallax tracking cursor smoothly
  const heroMouseX = useMotionValue(0);
  const heroMouseY = useMotionValue(0);
  const smoothHeroX = useSpring(heroMouseX, { stiffness: 120, damping: 20 });
  const smoothHeroY = useSpring(heroMouseY, { stiffness: 120, damping: 20 });
  const mapX = useTransform(smoothHeroX, [-0.5, 0.5], [-14, 14]);
  const mapY = useTransform(smoothHeroY, [-0.5, 0.5], [-10, 10]);
  const cardFastX = useTransform(smoothHeroX, [-0.5, 0.5], [20, -20]);
  const cardFastY = useTransform(smoothHeroY, [-0.5, 0.5], [14, -14]);
  const cardMidX = useTransform(smoothHeroX, [-0.5, 0.5], [-22, 22]);
  const cardMidY = useTransform(smoothHeroY, [-0.5, 0.5], [12, -12]);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    heroMouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    heroMouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleHeroMouseLeave = () => {
    heroMouseX.set(0);
    heroMouseY.set(0);
  };

  // Honorees for "Créatif du mois" (Kevin B. first to match the screenshot exactly)
  const honorees = React.useMemo(() => {
    const order = ['kevin-b', 'aicha-k', 'mohamed-d', 'grace-m'];
    return order
      .map((id) => TALENTS.find((t) => t.id === id))
      .filter((t): t is TalentProfile => Boolean(t));
  }, []);
  const [honoreeIdx, setHonoreeIdx] = useState(0);
  const activeHonoree = honorees[honoreeIdx] ?? TALENTS[3];

  React.useEffect(() => {
    if (spotlightPaused || honorees.length <= 1) return;
    const timer = window.setInterval(() => {
      setHonoreeIdx((prev) => (prev + 1) % honorees.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [spotlightPaused, honorees.length]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuggestions(false);
    onExploreTalents({ query: searchQuery.trim() });
  };

  const quickSuggestions = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return CATEGORIES.slice(0, 4);
    return CATEGORIES.filter((c) => c.title.toLowerCase().includes(q)).slice(0, 5);
  }, [searchQuery]);

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (!carouselRef.current) return;
    const isMobile = window.innerWidth < 640;
    const scrollAmount = isMobile
      ? carouselRef.current.clientWidth + 12
      : Math.max(280, carouselRef.current.clientWidth * 0.72);
    carouselRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  const handleCarouselScroll = () => {
    if (!carouselRef.current) return;
    const el = carouselRef.current;
    const step = el.clientWidth + 12;
    if (step > 0) {
      const idx = Math.round(el.scrollLeft / step);
      setActiveCarouselIdx(Math.max(0, Math.min(TALENTS.length - 1, idx)));
    }
  };

  return (
    <div id="top" className="w-full">
      {/* ================================================================= */}
      {/* 1. HERO SECTION (Exact Midnight Navy + Africa Visual + Stat Cards) */}
      {/* ================================================================= */}
      <section
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
        className="relative z-20 bg-[#051029] text-white"
      >
        {/* Ambient radial depth clipped inside its own backdrop layer so popovers never clip */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_45%,rgba(29,99,255,0.22),transparent_58%),radial-gradient(ellipse_at_15%_80%,rgba(255,122,0,0.08),transparent_48%)]" />
        </div>

        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 pt-7 pb-10 sm:pt-10 sm:pb-14 lg:pt-12 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
            {/* Left Copy + Search + Dual CTAs */}
            <div className="lg:col-span-6 relative z-30">
              {/* Live pulsing badge */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-[12px] sm:text-[12.5px] font-medium text-slate-200 mb-4 backdrop-blur-sm"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span>+120 créatifs disponibles maintenant</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="font-display font-extrabold text-[26px] sm:text-[clamp(2.2rem,4.2vw,3.45rem)] leading-[1.12] tracking-tight text-white [text-wrap:balance]"
              >
                Le plus grand réseau des{' '}
                <span className="text-[#FF7A00]">talents créatifs</span>{' '}
                d&apos;Afrique.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="mt-3.5 sm:mt-5 text-[13.5px] sm:text-[16.5px] text-slate-300 leading-relaxed max-w-[500px]"
              >
                Recrutez les meilleurs graphistes, community managers, développeurs, vidéastes et experts du digital, ou développez votre activité en trouvant de nouveaux clients.
              </motion.p>

              {/* Search Bar with live autocomplete anchored directly beneath the input */}
              <motion.form
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                onSubmit={handleSearchSubmit}
                className="relative mt-5 sm:mt-7 w-full sm:max-w-[490px]"
              >
                <div className="relative z-30">
                  <div className="relative flex items-center bg-white rounded-xl shadow-[0_12px_30px_rgba(0,0,0,0.28)] focus-within:ring-2 focus-within:ring-[#FF7A00] transition-shadow p-1">
                    <Search className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-slate-400 ml-2.5 sm:ml-3 shrink-0" />
                    <input
                      type="text"
                      value={searchQuery}
                      onFocus={() => setShowSuggestions(true)}
                      onBlur={() => setTimeout(() => setShowSuggestions(false), 160)}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Quel talent recherchez-vous ?"
                      aria-label="Quel talent recherchez-vous ?"
                      className="w-full py-2 sm:py-3 pl-2 sm:pl-2.5 pr-2 text-[14px] sm:text-[15px] text-[#0B1736] placeholder:text-slate-400 bg-transparent focus:outline-none rounded-xl min-w-0"
                    />
                    <motion.button
                      type="submit"
                      whileTap={{ scale: 0.94 }}
                      aria-label="Rechercher"
                      className="sm:hidden px-3 py-2 rounded-lg bg-[#051029] text-white text-[12.5px] font-semibold shrink-0 cursor-pointer"
                    >
                      OK
                    </motion.button>
                  </div>

                  <AnimatePresence>
                    {showSuggestions && quickSuggestions.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.99 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.99 }}
                        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute left-0 right-0 top-full mt-2 bg-white rounded-xl shadow-[0_20px_44px_rgba(5,16,41,0.32)] border border-slate-200 py-1.5 z-40 overflow-hidden"
                      >
                        {quickSuggestions.map((cat) => (
                          <button
                            key={cat.id}
                            type="button"
                            onMouseDown={(e) => {
                              e.preventDefault();
                              onExploreTalents({ categoryId: cat.id });
                            }}
                            className="w-full px-4 py-2.5 flex items-center justify-between text-left hover:bg-slate-50 transition-colors cursor-pointer"
                          >
                            <span className="text-[14px] font-medium text-[#0B1736]">
                              {cat.title}
                            </span>
                            <span className="text-[12px] text-slate-400 tabular-nums">
                              {cat.prosCount}
                            </span>
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* 1-Tap Quick Filter Chips */}
                <div className="mt-3 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                  <span className="text-[11.5px] text-slate-400 shrink-0 mr-0.5">Populaire :</span>
                  {QUICK_SEARCH_CHIPS.map((chip) => (
                    <motion.button
                      key={chip.categoryId}
                      type="button"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => onExploreTalents({ categoryId: chip.categoryId })}
                      className="px-2.5 py-1 rounded-full bg-white/8 hover:bg-white/15 border border-white/12 text-[11.5px] font-medium text-slate-200 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {chip.label}
                    </motion.button>
                  ))}
                </div>

                {/* Primary & Secondary CTAs */}
                <div className="mt-3.5 sm:mt-4 grid grid-cols-1 xs:grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3.5">
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.96 }}
                    className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl bg-[#FF7A00] hover:bg-[#E86B00] text-white font-semibold text-[14px] sm:text-[15px] shadow-[0_10px_24px_rgba(255,122,0,0.34)] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Trouver un talent</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => onOpenAuth('signup', 'creatif')}
                    className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl bg-[#1D63FF] hover:bg-[#1351DF] text-white font-semibold text-[14px] sm:text-[15px] shadow-[0_10px_24px_rgba(29,99,255,0.34)] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Je suis un créatif</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </motion.button>
                </div>
              </motion.form>
            </div>

            {/* Right Africa Continent Collage + Orbiting Network Rings + Floating Stat Cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 relative flex flex-col items-center justify-center"
            >
              <div className="relative w-full max-w-[440px] sm:max-w-[560px] aspect-[4/3] flex items-center justify-center">
                {/* Subtle animated orbital rings echoing the CreativHub network */}
                <svg
                  viewBox="0 0 420 420"
                  aria-hidden="true"
                  className="pointer-events-none absolute w-[94%] h-[94%] opacity-70 animate-orbit-slow"
                  fill="none"
                >
                  <circle
                    cx="210"
                    cy="210"
                    r="176"
                    stroke="url(#orbitBlue)"
                    strokeWidth="1.5"
                    strokeDasharray="6 10"
                    className="animate-dash-flow"
                  />
                  <circle cx="386" cy="210" r="4.5" fill="#FF7A00" />
                  <circle cx="88" cy="82" r="3.5" fill="#4D8BFF" />
                  <defs>
                    <linearGradient id="orbitBlue" x1="34" y1="34" x2="386" y2="386" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#4D8BFF" stopOpacity="0.95" />
                      <stop offset="1" stopColor="#FF7A00" stopOpacity="0.85" />
                    </linearGradient>
                  </defs>
                </svg>

                <svg
                  viewBox="0 0 420 420"
                  aria-hidden="true"
                  className="pointer-events-none absolute w-[76%] h-[76%] opacity-55 animate-orbit-reverse"
                  fill="none"
                >
                  <circle
                    cx="210"
                    cy="210"
                    r="164"
                    stroke="#60A5FA"
                    strokeWidth="1.25"
                    strokeDasharray="4 12"
                    className="animate-dash-flow-reverse"
                  />
                  <circle cx="210" cy="46" r="3.5" fill="#60A5FA" />
                </svg>

                {/* Africa collage image feathered with true alpha radial mask + smooth cursor parallax */}
                <motion.div
                  style={{ x: mapX, y: mapY }}
                  className="relative w-full h-full hero-africa-mask will-change-transform"
                >
                  <img
                    src={HERO_AFRICA_IMAGE}
                    alt="Réseau des talents créatifs africains sur la carte de l'Afrique"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover scale-[1.06]"
                  />
                </motion.div>

                {/* Floating Stat Cards on Tablet & Desktop (hidden on phones to prevent overlap) */}
                <motion.div
                  style={{ x: cardFastX, y: cardFastY }}
                  initial={{ opacity: 0, y: 18, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={{ scale: 1.07 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22, delay: 0.2 }}
                  className="hidden sm:flex animate-float-slow absolute top-5 right-4 bg-white/95 backdrop-blur-md text-[#0B1736] rounded-2xl px-4 py-3 shadow-[0_18px_40px_rgba(0,0,0,0.38)] border border-white items-center gap-3.5 cursor-default"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FFF2E8] to-[#FFE1CC] text-[#FF6B2C] flex items-center justify-center shrink-0 shadow-xs">
                    <Users className="w-5 h-5" />
                  </div>
                  <div className="leading-tight">
                    <div className="font-display font-extrabold text-[17px] tabular-nums">
                      <AnimatedCount target={10000} />
                    </div>
                    <div className="text-[12px] text-slate-500 font-medium whitespace-nowrap">
                      Talents actifs
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  style={{ x: cardMidX, y: cardMidY }}
                  initial={{ opacity: 0, x: -18, scale: 0.92 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  whileHover={{ scale: 1.07 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22, delay: 0.32 }}
                  className="hidden sm:flex animate-float-delayed absolute left-2 top-[54%] -translate-y-1/2 bg-white/95 backdrop-blur-md text-[#0B1736] rounded-2xl px-4 py-3 shadow-[0_18px_40px_rgba(0,0,0,0.38)] border border-white items-center gap-3.5 cursor-default"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ECF3FF] to-[#D4E5FF] text-[#1D63FF] flex items-center justify-center shrink-0 shadow-xs">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div className="leading-tight">
                    <div className="font-display font-extrabold text-[17px] tabular-nums">
                      <AnimatedCount target={4500} />
                    </div>
                    <div className="text-[12px] text-slate-500 font-medium whitespace-nowrap">
                      Entreprises
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  style={{ x: cardFastX, y: cardMidY }}
                  initial={{ opacity: 0, y: 18, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={{ scale: 1.07 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22, delay: 0.42 }}
                  className="hidden sm:flex animate-float-subtle absolute bottom-6 right-2 bg-white/95 backdrop-blur-md text-[#0B1736] rounded-2xl px-4 py-3 shadow-[0_18px_40px_rgba(0,0,0,0.38)] border border-white items-center gap-3.5 cursor-default"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FFF4E5] to-[#FFE0B8] text-[#FF7A00] flex items-center justify-center shrink-0 shadow-xs">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div className="leading-tight">
                    <div className="font-display font-extrabold text-[17px] tabular-nums">
                      <AnimatedCount target={25000} />
                    </div>
                    <div className="text-[12px] text-slate-500 font-medium whitespace-nowrap">
                      Missions réalisées
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Clean Native-Style 3-Column Stat Grid on Mobile */}
              <div className="sm:hidden grid grid-cols-3 gap-2 w-full mt-3">
                {[
                  { icon: Users, target: 10000, label: 'Talents', color: 'text-[#FF7A00]', bg: 'bg-[#FF7A00]/15' },
                  { icon: Building2, target: 4500, label: 'Entreprises', color: 'text-[#60A5FA]', bg: 'bg-[#1D63FF]/20' },
                  { icon: Briefcase, target: 25000, label: 'Missions', color: 'text-amber-400', bg: 'bg-amber-400/15' },
                ].map((stat, idx) => {
                  const StatIcon = stat.icon;
                  return (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: 0.18 + idx * 0.08 }}
                      className="rounded-xl bg-white/8 border border-white/12 backdrop-blur-sm px-2.5 py-2.5 text-center"
                    >
                      <div className={`w-7 h-7 rounded-lg ${stat.bg} ${stat.color} flex items-center justify-center mx-auto mb-1.5`}>
                        <StatIcon className="w-3.5 h-3.5" />
                      </div>
                      <div className="font-display font-extrabold text-[13.5px] text-white tabular-nums leading-tight">
                        <AnimatedCount target={stat.target} />
                      </div>
                      <div className="text-[10.5px] text-slate-300 mt-0.5 truncate">
                        {stat.label}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. EXPLOREZ LES MÉTIERS LES PLUS RECHERCHÉS (Larger 3D Cards)     */}
      {/* ================================================================= */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-8 sm:pb-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4 }}
          className="text-center"
        >
          <h2 className="font-display font-bold text-[21px] sm:text-[31px] text-[#0B1736] tracking-tight">
            Explorez les métiers les plus recherchés
          </h2>
          <p className="mt-1.5 sm:mt-2 text-[13px] sm:text-[15px] text-slate-500">
            Des spécialistes vérifiés et immédiatement disponibles dans toute l&apos;Afrique francophone.
          </p>
        </motion.div>

        <div className="mt-6 sm:mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.iconKey];
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22, delay: idx * 0.04 }}
              >
                <TiltCard
                  maxTilt={7}
                  glareColor="rgba(255, 122, 0, 0.12)"
                  onClick={() => onExploreTalents({ categoryId: category.id })}
                  className="bg-white rounded-2xl border border-slate-200/85 p-3.5 sm:p-5 card-depth hover:border-[#1D63FF]/45 transition-colors cursor-pointer h-full flex flex-col justify-between"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0 shadow-sm transition-transform duration-300 group-hover/tilt:scale-110 group-hover/tilt:-rotate-6"
                      style={{ backgroundColor: category.accentBg, color: category.accentColor }}
                    >
                      <Icon className="w-5 h-5 sm:w-7 sm:h-7" />
                    </div>
                    <div className="inline-flex items-center gap-1 text-[11.5px] sm:text-[13px] font-bold text-[#0B1736] tabular-nums bg-amber-50 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg">
                      <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-amber-400 text-amber-400" />
                      <span>{category.rating.toFixed(1)}</span>
                    </div>
                  </div>

                  <div className="mt-3 sm:mt-4">
                    <h3 className="font-display font-bold text-[14.5px] sm:text-[17.5px] text-[#0B1736] leading-snug">
                      {category.title}
                    </h3>
                    <p className="mt-0.5 sm:mt-1 text-[11.5px] sm:text-[13px] text-slate-500 tabular-nums">
                      {category.prosCount} disponibles
                    </p>
                  </div>

                  <div className="mt-3 sm:mt-4 pt-2.5 sm:pt-3.5 border-t border-slate-100 flex items-center justify-between gap-1">
                    <div className="min-w-0">
                      <span className="block text-[10px] sm:text-[11px] text-slate-400">À partir de</span>
                      <span className="font-display font-extrabold text-[13px] sm:text-[15px] text-[#0B1736] tabular-nums truncate block">
                        {formatFcfa(category.startingPrice)}
                      </span>
                    </div>
                    <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-100 group-hover/tilt:bg-[#1D63FF] text-slate-500 group-hover/tilt:text-white flex items-center justify-center transition-colors shrink-0">
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </span>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onExploreTalents()}
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-[#1D63FF] text-[14px] font-semibold text-[#1D63FF] shadow-sm transition-all cursor-pointer"
          >
            <span>Voir toutes les catégories</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </motion.button>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. LES MEILLEURS TALENTS DU MOMENT (Larger Sculpted Cards)        */}
      {/* ================================================================= */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-9">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.35 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-5 sm:mb-6"
        >
          <div>
            <h2 className="font-display font-bold text-[22px] sm:text-[28px] text-[#0B1736] tracking-tight">
              Les meilleurs talents du moment
            </h2>
            <p className="text-[13.5px] sm:text-[14px] text-slate-500 mt-1">
              Les créatifs les mieux notés par les entreprises africaines cette semaine.
            </p>
          </div>
          <div className="flex items-center justify-between sm:justify-end gap-3">
            <button
              type="button"
              onClick={() => onExploreTalents()}
              className="group inline-flex items-center gap-1.5 text-[13.5px] sm:text-[14px] font-semibold text-[#1D63FF] hover:text-[#1351DF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Voir tous les talents</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <div className="flex md:hidden items-center gap-1.5">
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={() => scrollCarousel('left')}
                aria-label="Talents précédents"
                className="w-8 h-8 rounded-full bg-white border border-slate-200 shadow-xs flex items-center justify-center text-slate-600 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={() => scrollCarousel('right')}
                aria-label="Talents suivants"
                className="w-8 h-8 rounded-full bg-white border border-slate-200 shadow-xs flex items-center justify-center text-slate-600 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </motion.div>

        <div className="relative">
          {/* Left Arrow */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => scrollCarousel('left')}
            aria-label="Talents précédents"
            className="hidden md:flex absolute -left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white border border-slate-200 shadow-lg items-center justify-center text-slate-600 hover:text-[#1D63FF] hover:border-[#1D63FF] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </motion.button>

          {/* Horizontal Touch-Friendly Carousel — Full-Width Cards on Mobile */}
          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            className="flex gap-3 sm:gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory py-3 -my-3 sm:px-1"
          >
            {TALENTS.map((talent, idx) => (
              <motion.div
                key={talent.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ type: 'spring', stiffness: 280, damping: 24, delay: Math.min(idx * 0.06, 0.3) }}
                className="snap-center sm:snap-start shrink-0 w-full min-w-full sm:min-w-0 sm:w-[325px]"
              >
                <TalentCard
                  talent={talent}
                  isFavorite={favorites.includes(talent.id)}
                  onToggleFavorite={onToggleFavorite}
                  onSelectTalent={onSelectTalent}
                />
              </motion.div>
            ))}
          </div>

          {/* Mobile Carousel Pagination Dots */}
          <div className="sm:hidden flex items-center justify-center gap-1.5 mt-4">
            {TALENTS.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                aria-label={`Afficher ${t.name}`}
                onClick={() => {
                  if (!carouselRef.current) return;
                  carouselRef.current.scrollTo({
                    left: idx * (carouselRef.current.clientWidth + 12),
                    behavior: 'smooth',
                  });
                }}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeCarouselIdx
                    ? 'w-6 bg-[#1D63FF]'
                    : 'w-1.5 bg-slate-300'
                }`}
              />
            ))}
          </div>

          {/* Right Arrow */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => scrollCarousel('right')}
            aria-label="Talents suivants"
            className="hidden md:flex absolute -right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white border border-slate-200 shadow-lg items-center justify-center text-slate-600 hover:text-[#1D63FF] hover:border-[#1D63FF] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. COMMENT ÇA MARCHE ? (Interactive Mobile Switcher + Split Desk) */}
      {/* ================================================================= */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-slate-200/70 bg-gradient-to-r from-[#EEF4FF] via-[#F7F9FD] to-[#FFF4E9] px-4 sm:px-8 py-7 sm:py-8"
        >
          <h2 className="font-display font-bold text-[21px] sm:text-[24px] text-[#0B1736] text-center tracking-tight">
            Comment ça marche ?
          </h2>

          {/* Interactive Segmented Switcher on Mobile & Tablet */}
          <div className="lg:hidden mt-4 flex justify-center">
            <div className="inline-grid grid-cols-2 p-1 rounded-xl bg-white/90 border border-slate-200/80 shadow-xs">
              {(
                [
                  { id: 'entreprise', label: 'Entreprises', activeColor: 'bg-[#1D63FF]' },
                  { id: 'creatif', label: 'Créatifs', activeColor: 'bg-[#FF7A00]' },
                ] as const
              ).map((tab) => {
                const active = howTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setHowTab(tab.id);
                      setActiveStepIdx(0);
                    }}
                    className={`relative px-4 py-2 rounded-lg text-[13px] font-semibold transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-slate-600'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="how-it-works-pill"
                        transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                        className={`absolute inset-0 rounded-lg ${tab.activeColor}`}
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 sm:mt-7 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            {/* Pour les entreprises */}
            <div className={howTab === 'entreprise' ? 'block' : 'hidden lg:block'}>
              <h3 className="hidden lg:block font-display font-bold text-[16px] text-[#1D63FF] text-center mb-6">
                Pour les entreprises
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4 relative">
                {BUSINESS_STEPS.map((step, i) => {
                  const Icon = step.icon;
                  const isSelected = howTab === 'entreprise' && activeStepIdx === i;
                  return (
                    <motion.button
                      key={step.num}
                      type="button"
                      onClick={() => {
                        setHowTab('entreprise');
                        setActiveStepIdx(i);
                      }}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      whileTap={{ scale: 0.96 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 24, delay: i * 0.06 }}
                      className="group relative flex flex-col items-center text-center cursor-pointer"
                    >
                      {i < BUSINESS_STEPS.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="hidden sm:block absolute top-6 left-[calc(50%+28px)] w-[calc(100%-40px)] border-t-2 border-dotted border-[#8DB4FF]"
                        />
                      )}
                      <motion.div
                        whileHover={{ scale: 1.12, y: -3 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                        className={`relative z-10 w-12 h-12 rounded-full shadow-[0_4px_14px_rgba(29,99,255,0.12)] border flex items-center justify-center mb-2.5 transition-colors ${
                          isSelected
                            ? 'bg-[#1D63FF] border-[#1D63FF] text-white'
                            : 'bg-white border-[#D8E6FF] text-[#1D63FF]'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </motion.div>
                      <p className="text-[12.5px] font-semibold text-[#0B1736] leading-snug max-w-[125px]">
                        {step.num} {step.label}
                      </p>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Pour les créatifs */}
            <div
              className={`lg:border-l lg:border-slate-200/80 lg:pl-10 ${
                howTab === 'creatif' ? 'block' : 'hidden lg:block'
              }`}
            >
              <h3 className="hidden lg:block font-display font-bold text-[16px] text-[#FF7A00] text-center mb-6">
                Pour les créatifs
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4 relative">
                {CREATIVE_STEPS.map((step, i) => {
                  const Icon = step.icon;
                  const isSelected = howTab === 'creatif' && activeStepIdx === i;
                  return (
                    <motion.button
                      key={step.num}
                      type="button"
                      onClick={() => {
                        setHowTab('creatif');
                        setActiveStepIdx(i);
                      }}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      whileTap={{ scale: 0.96 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 24, delay: 0.08 + i * 0.06 }}
                      className="group relative flex flex-col items-center text-center cursor-pointer"
                    >
                      {i < CREATIVE_STEPS.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="hidden sm:block absolute top-6 left-[calc(50%+28px)] w-[calc(100%-40px)] border-t-2 border-dotted border-[#FFC085]"
                        />
                      )}
                      <motion.div
                        whileHover={{ scale: 1.12, y: -3 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                        className={`relative z-10 w-12 h-12 rounded-full shadow-[0_4px_14px_rgba(255,122,0,0.12)] border flex items-center justify-center mb-2.5 transition-colors ${
                          isSelected
                            ? 'bg-[#FF7A00] border-[#FF7A00] text-white'
                            : 'bg-white border-[#FFE0C2] text-[#FF7A00]'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </motion.div>
                      <p className="text-[12.5px] font-semibold text-[#0B1736] leading-snug max-w-[125px]">
                        {step.num} {step.label}
                      </p>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Interactive Step Detail Caption */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${howTab}-${activeStepIdx}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="mt-5 mx-auto max-w-xl text-center px-4 py-2.5 rounded-xl bg-white/85 border border-slate-200/70 text-[12.5px] sm:text-[13px] text-slate-600 shadow-xs"
            >
              <span
                className={`font-semibold mr-1.5 ${
                  howTab === 'entreprise' ? 'text-[#1D63FF]' : 'text-[#FF7A00]'
                }`}
              >
                Étape {activeStepIdx + 1} :
              </span>
              {(howTab === 'entreprise' ? BUSINESS_STEPS : CREATIVE_STEPS)[activeStepIdx]?.detail}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </section>

      {/* ================================================================= */}
      {/* 5. POURQUOI CHOISIR CREATIVHUB AFRICA ? (Dark Navy Banner)        */}
      {/* ================================================================= */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl bg-gradient-to-r from-[#051230] via-[#0A1F4E] to-[#051230] text-white px-6 sm:px-8 py-8 shadow-[0_14px_34px_rgba(5,16,41,0.18)]"
        >
          <h2 className="font-display font-bold text-[20px] sm:text-[23px] text-center tracking-tight mb-7">
            Pourquoi choisir CreativHub Africa ?
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 sm:gap-6">
            {WHY_FEATURES.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  whileHover={{ y: -3 }}
                  className="group flex flex-col sm:flex-row items-start gap-2.5 sm:gap-3 rounded-xl bg-white/5 border border-white/10 p-3.5 sm:p-0 sm:bg-transparent sm:border-0"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#1D63FF]/15 border border-[#4D8BFF]/30 text-[#5BA0FF] group-hover:bg-[#1D63FF] group-hover:text-white group-hover:scale-110 transition-all duration-200 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-[13px] sm:text-[13.5px] text-white leading-snug">
                      {feat.title}
                    </h3>
                    <p className="mt-1 text-[11px] sm:text-[11.5px] text-slate-300 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* ================================================================= */}
      {/* 6. CRÉATIF DU MOIS (Laurel Spotlight) + TALENTS PAR PAYS          */}
      {/* ================================================================= */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Créatif du mois (auto-rotating with hover pause) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => setSpotlightPaused(true)}
            onMouseLeave={() => setSpotlightPaused(false)}
            className="lg:col-span-5 relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#071535] via-[#131F3A] to-[#4A3217] text-white p-6 shadow-[0_14px_32px_rgba(7,21,53,0.18)] flex flex-col justify-between min-h-[248px]"
          >
            {/* Warm golden ambient bokeh */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 w-52 h-52 rounded-full bg-[#FF9D2E]/20 blur-2xl animate-float-slow"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-14 bottom-6 w-24 h-24 rounded-full bg-[#FF7A00]/15 blur-xl animate-float-delayed"
            />

            <div className="relative z-10 flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <h2 className="font-display font-bold text-[19px] text-white tracking-tight">
                  Créatif du mois
                </h2>
                <Crown className="w-4.5 h-4.5 text-[#FBBF24] fill-[#FBBF24]" />
              </div>
              <div className="flex items-center gap-1.5">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.88 }}
                  onClick={() =>
                    setHonoreeIdx((prev) => (prev - 1 + honorees.length) % honorees.length)
                  }
                  aria-label="Créatif précédent"
                  className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.88 }}
                  onClick={() => setHonoreeIdx((prev) => (prev + 1) % honorees.length)}
                  aria-label="Créatif suivant"
                  className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </motion.button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeHonoree.id}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -45) {
                    setHonoreeIdx((prev) => (prev + 1) % honorees.length);
                  } else if (info.offset.x > 45) {
                    setHonoreeIdx((prev) => (prev - 1 + honorees.length) % honorees.length);
                  }
                }}
                initial={{ opacity: 0, x: 16, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -16, scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                className="relative z-10 flex flex-col sm:flex-row items-center gap-5 my-auto cursor-grab active:cursor-grabbing"
              >
                {/* Avatar framed in animated golden laurel wreath SVG */}
                <div className="relative w-[132px] h-[132px] flex items-center justify-center shrink-0">
                  <svg
                    viewBox="0 0 160 160"
                    className="animate-laurel absolute inset-0 w-full h-full text-[#E8B243]"
                    fill="none"
                    aria-hidden="true"
                  >
                    {/* Left laurel branch */}
                    <path
                      d="M52 136C28 122 18 96 22 68C25 48 36 33 50 24"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    {/* Right laurel branch */}
                    <path
                      d="M108 136C132 122 142 96 138 68C135 48 124 33 110 24"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    {/* Left leaves */}
                    <ellipse cx="26" cy="112" rx="8" ry="3.8" transform="rotate(-35 26 112)" fill="currentColor" />
                    <ellipse cx="18" cy="94" rx="8.5" ry="3.8" transform="rotate(-15 18 94)" fill="currentColor" />
                    <ellipse cx="18" cy="74" rx="8.5" ry="3.8" transform="rotate(8 18 74)" fill="currentColor" />
                    <ellipse cx="24" cy="54" rx="8" ry="3.8" transform="rotate(28 24 54)" fill="currentColor" />
                    <ellipse cx="36" cy="36" rx="7.5" ry="3.5" transform="rotate(44 36 36)" fill="currentColor" />
                    {/* Right leaves */}
                    <ellipse cx="134" cy="112" rx="8" ry="3.8" transform="rotate(35 134 112)" fill="currentColor" />
                    <ellipse cx="142" cy="94" rx="8.5" ry="3.8" transform="rotate(15 142 94)" fill="currentColor" />
                    <ellipse cx="142" cy="74" rx="8.5" ry="3.8" transform="rotate(-8 142 74)" fill="currentColor" />
                    <ellipse cx="136" cy="54" rx="8" ry="3.8" transform="rotate(-28 136 54)" fill="currentColor" />
                    <ellipse cx="124" cy="36" rx="7.5" ry="3.5" transform="rotate(-44 124 36)" fill="currentColor" />
                    {/* Bottom ribbon knot */}
                    <circle cx="80" cy="140" r="3.5" fill="#FDE08D" />
                    <path d="M54 136Q80 146 106 136" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                  </svg>

                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="w-[94px] h-[94px] rounded-full overflow-hidden ring-2 ring-[#F5C754] shadow-lg bg-slate-800"
                  >
                    <img
                      src={activeHonoree.avatar}
                      alt={activeHonoree.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </motion.div>
                </div>

                {/* Tribute copy */}
                <div className="text-center sm:text-left">
                  <p className="text-[12px] text-amber-200/90 font-medium">
                    Félicitations à
                  </p>
                  <h3 className="font-display font-bold text-[24px] text-white leading-tight mt-0.5">
                    {activeHonoree.name}
                  </h3>
                  <div className="mt-1.5 inline-block px-2.5 py-0.5 rounded bg-[#FF7A00] text-white text-[11.5px] font-semibold">
                    {activeHonoree.honoreeTag ?? activeHonoree.role}
                  </div>
                  <p className="mt-2.5 text-[12.5px] text-slate-200 leading-relaxed max-w-[240px]">
                    {activeHonoree.honoreeQuote ??
                      'Pour son talent exceptionnel et son professionnalisme.'}
                  </p>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => onSelectTalent(activeHonoree)}
                    className="mt-3.5 px-4 py-1.5 rounded-lg border border-white/40 hover:border-white hover:bg-white hover:text-[#0B1736] text-white text-[12.5px] font-semibold transition-colors cursor-pointer"
                  >
                    Découvrir son profil
                  </motion.button>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Pagination dots */}
            <div className="relative z-10 flex items-center justify-center sm:justify-start gap-2 mt-5 sm:pl-9">
              {honorees.map((h, idx) => (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => setHonoreeIdx(idx)}
                  aria-label={`Voir le créatif du mois : ${h.name}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === honoreeIdx
                      ? 'w-6 bg-[#FF7A00]'
                      : 'w-2 bg-white/30 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
          </motion.div>

          {/* Right: Talents par pays */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35 }}
              className="flex items-center justify-between gap-4 mb-5"
            >
              <h2 className="font-display font-bold text-[20px] sm:text-[23px] text-[#0B1736] tracking-tight">
                Talents par pays
              </h2>
              <button
                type="button"
                onClick={() => onExploreTalents()}
                className="group inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#1D63FF] hover:text-[#1351DF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Voir tous les pays</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </motion.div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
              {COUNTRIES.map((country, idx) => (
                <motion.div
                  key={country.code}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24, delay: idx * 0.06 }}
                  className={idx === COUNTRIES.length - 1 ? 'col-span-2 sm:col-span-1' : ''}
                >
                  <TiltCard
                    maxTilt={8}
                    onClick={() => onExploreTalents({ countryCode: country.code })}
                    className="bg-white rounded-2xl border border-slate-200/90 px-3.5 py-6 text-center card-depth hover:border-[#1D63FF]/45 transition-colors flex flex-col items-center justify-center cursor-pointer h-full"
                  >
                    <CountryFlag
                      code={country.code}
                      size="lg"
                      className="mb-4 transition-transform duration-300 group-hover/tilt:scale-115 group-hover/tilt:-rotate-3"
                    />
                    <span className="font-display font-bold text-[14.5px] text-[#0B1736] leading-snug">
                      {country.name}
                    </span>
                    <span className="mt-1 text-[12px] text-slate-500 tabular-nums">
                      {country.talentsCount}
                    </span>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
