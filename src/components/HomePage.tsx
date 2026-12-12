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
  { num: '1.', label: 'Publiez votre besoin', icon: FilePlus2 },
  { num: '2.', label: 'Recevez des propositions', icon: Users },
  { num: '3.', label: 'Choisissez le professionnel', icon: CheckCircle2 },
  { num: '4.', label: 'Suivez votre projet', icon: MonitorCheck },
];

const CREATIVE_STEPS = [
  { num: '1.', label: 'Créez votre profil', icon: UserPlus },
  { num: '2.', label: 'Présentez votre portfolio', icon: Images },
  { num: '3.', label: 'Recevez des missions', icon: ClipboardCheck },
  { num: '4.', label: 'Développez votre activité', icon: BarChart3 },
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
    const scrollAmount = Math.max(280, carouselRef.current.clientWidth * 0.72);
    carouselRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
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

        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 pb-14 lg:pt-12 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
            {/* Left Copy + Search + Dual CTAs */}
            <div className="lg:col-span-6 relative z-30">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="font-display font-extrabold text-[clamp(2.2rem,4.2vw,3.45rem)] leading-[1.1] tracking-tight text-white [text-wrap:balance]"
              >
                Le plus grand réseau des{' '}
                <span className="text-[#FF7A00]">talents créatifs</span>{' '}
                d&apos;Afrique.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 text-[15.5px] sm:text-[16.5px] text-slate-300 leading-relaxed max-w-[500px]"
              >
                Recrutez les meilleurs graphistes, community managers, développeurs, vidéastes et experts du digital, ou développez votre activité en trouvant de nouveaux clients.
              </motion.p>

              {/* Search Bar with live autocomplete anchored directly beneath the input */}
              <motion.form
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                onSubmit={handleSearchSubmit}
                className="relative mt-7 max-w-[490px]"
              >
                <div className="relative z-30">
                  <div className="relative flex items-center bg-white rounded-xl shadow-[0_12px_30px_rgba(0,0,0,0.28)] focus-within:ring-2 focus-within:ring-[#FF7A00] transition-shadow">
                    <Search className="w-5 h-5 text-slate-400 ml-4 shrink-0" />
                    <input
                      type="text"
                      value={searchQuery}
                      onFocus={() => setShowSuggestions(true)}
                      onBlur={() => setTimeout(() => setShowSuggestions(false), 160)}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Quel talent recherchez-vous ?"
                      aria-label="Quel talent recherchez-vous ?"
                      className="w-full py-3.5 pl-3 pr-4 text-[15px] text-[#0B1736] placeholder:text-slate-400 bg-transparent focus:outline-none rounded-xl"
                    />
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

                {/* Primary & Secondary CTAs */}
                <div className="mt-4 flex flex-wrap items-center gap-3.5">
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    className="group flex-1 sm:flex-none inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#FF7A00] hover:bg-[#E86B00] text-white font-semibold text-[15px] shadow-[0_10px_24px_rgba(255,122,0,0.34)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Trouver un talent</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => onOpenAuth('signup', 'creatif')}
                    className="group flex-1 sm:flex-none inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#1D63FF] hover:bg-[#1351DF] text-white font-semibold text-[15px] shadow-[0_10px_24px_rgba(29,99,255,0.34)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
              className="lg:col-span-6 relative flex items-center justify-center"
            >
              <div className="relative w-full max-w-[560px] aspect-[4/3] flex items-center justify-center">
                {/* Subtle animated orbital rings echoing the CreativHub network */}
                <svg
                  viewBox="0 0 420 420"
                  aria-hidden="true"
                  className="pointer-events-none absolute w-[92%] h-[92%] opacity-45 animate-orbit-slow"
                  fill="none"
                >
                  <circle
                    cx="210"
                    cy="210"
                    r="176"
                    stroke="url(#orbitBlue)"
                    strokeWidth="1"
                    strokeDasharray="6 10"
                  />
                  <circle cx="386" cy="210" r="4.5" fill="#FF7A00" />
                  <circle cx="88" cy="82" r="3.5" fill="#4D8BFF" />
                  <defs>
                    <linearGradient id="orbitBlue" x1="34" y1="34" x2="386" y2="386" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#4D8BFF" stopOpacity="0.8" />
                      <stop offset="1" stopColor="#FF7A00" stopOpacity="0.6" />
                    </linearGradient>
                  </defs>
                </svg>

                <svg
                  viewBox="0 0 420 420"
                  aria-hidden="true"
                  className="pointer-events-none absolute w-[74%] h-[74%] opacity-35 animate-orbit-reverse"
                  fill="none"
                >
                  <circle
                    cx="210"
                    cy="210"
                    r="164"
                    stroke="#4D8BFF"
                    strokeWidth="0.9"
                    strokeDasharray="3 12"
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

                {/* Floating Stat Card 1: +10 000 Talents actifs (Top Right) */}
                <motion.div
                  style={{ x: cardFastX, y: cardFastY }}
                  initial={{ opacity: 0, y: 18, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={{ scale: 1.07 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22, delay: 0.2 }}
                  className="animate-float-slow absolute top-3 right-1 sm:top-5 sm:right-4 bg-white/95 backdrop-blur-md text-[#0B1736] rounded-2xl px-4 py-3 shadow-[0_18px_40px_rgba(0,0,0,0.38)] border border-white flex items-center gap-3.5 cursor-default"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FFF2E8] to-[#FFE1CC] text-[#FF6B2C] flex items-center justify-center shrink-0 shadow-xs">
                    <Users className="w-5 h-5" />
                  </div>
                  <div className="leading-tight">
                    <div className="font-display font-extrabold text-[16px] sm:text-[17px] tabular-nums">
                      <AnimatedCount target={10000} />
                    </div>
                    <div className="text-[12px] text-slate-500 font-medium whitespace-nowrap">
                      Talents actifs
                    </div>
                  </div>
                </motion.div>

                {/* Floating Stat Card 2: +4 500 Entreprises (Middle Left) */}
                <motion.div
                  style={{ x: cardMidX, y: cardMidY }}
                  initial={{ opacity: 0, x: -18, scale: 0.92 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  whileHover={{ scale: 1.07 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22, delay: 0.32 }}
                  className="animate-float-delayed absolute left-0 sm:left-2 top-[54%] -translate-y-1/2 bg-white/95 backdrop-blur-md text-[#0B1736] rounded-2xl px-4 py-3 shadow-[0_18px_40px_rgba(0,0,0,0.38)] border border-white flex items-center gap-3.5 cursor-default"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ECF3FF] to-[#D4E5FF] text-[#1D63FF] flex items-center justify-center shrink-0 shadow-xs">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div className="leading-tight">
                    <div className="font-display font-extrabold text-[16px] sm:text-[17px] tabular-nums">
                      <AnimatedCount target={4500} />
                    </div>
                    <div className="text-[12px] text-slate-500 font-medium whitespace-nowrap">
                      Entreprises
                    </div>
                  </div>
                </motion.div>

                {/* Floating Stat Card 3: +25 000 Missions réalisées (Bottom Right) */}
                <motion.div
                  style={{ x: cardFastX, y: cardMidY }}
                  initial={{ opacity: 0, y: 18, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={{ scale: 1.07 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22, delay: 0.42 }}
                  className="animate-float-subtle absolute bottom-4 right-1 sm:bottom-6 sm:right-2 bg-white/95 backdrop-blur-md text-[#0B1736] rounded-2xl px-4 py-3 shadow-[0_18px_40px_rgba(0,0,0,0.38)] border border-white flex items-center gap-3.5 cursor-default"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FFF4E5] to-[#FFE0B8] text-[#FF7A00] flex items-center justify-center shrink-0 shadow-xs">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div className="leading-tight">
                    <div className="font-display font-extrabold text-[16px] sm:text-[17px] tabular-nums">
                      <AnimatedCount target={25000} />
                    </div>
                    <div className="text-[12px] text-slate-500 font-medium whitespace-nowrap">
                      Missions réalisées
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. EXPLOREZ LES MÉTIERS LES PLUS RECHERCHÉS (Larger 3D Cards)     */}
      {/* ================================================================= */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-14 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4 }}
          className="text-center"
        >
          <h2 className="font-display font-bold text-[26px] sm:text-[31px] text-[#0B1736] tracking-tight">
            Explorez les métiers les plus recherchés
          </h2>
          <p className="mt-2 text-[15px] text-slate-500">
            Des spécialistes vérifiés et immédiatement disponibles dans toute l&apos;Afrique francophone.
          </p>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.iconKey];
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22, delay: idx * 0.05 }}
              >
                <TiltCard
                  maxTilt={7}
                  glareColor="rgba(255, 122, 0, 0.12)"
                  onClick={() => onExploreTalents({ categoryId: category.id })}
                  className="bg-white rounded-2xl border border-slate-200/85 p-5 card-depth hover:border-[#1D63FF]/45 transition-colors cursor-pointer h-full flex flex-col justify-between"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-sm transition-transform duration-300 group-hover/tilt:scale-110 group-hover/tilt:-rotate-6"
                      style={{ backgroundColor: category.accentBg, color: category.accentColor }}
                    >
                      <Icon className="w-7 h-7" />
                    </div>
                    <div className="inline-flex items-center gap-1 text-[13px] font-bold text-[#0B1736] tabular-nums bg-amber-50 px-2.5 py-1 rounded-lg">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{category.rating.toFixed(1)}</span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <h3 className="font-display font-bold text-[17.5px] text-[#0B1736] leading-snug">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-[13px] text-slate-500 tabular-nums">
                      {category.prosCount} disponibles
                    </p>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="block text-[11px] text-slate-400">À partir de</span>
                      <span className="font-display font-extrabold text-[15px] text-[#0B1736] tabular-nums">
                        {formatFcfa(category.startingPrice)}
                      </span>
                    </div>
                    <span className="w-8 h-8 rounded-full bg-slate-100 group-hover/tilt:bg-[#1D63FF] text-slate-500 group-hover/tilt:text-white flex items-center justify-center transition-colors">
                      <ArrowRight className="w-4 h-4" />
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
          className="flex items-center justify-between gap-4 mb-6"
        >
          <div>
            <h2 className="font-display font-bold text-[24px] sm:text-[28px] text-[#0B1736] tracking-tight">
              Les meilleurs talents du moment
            </h2>
            <p className="text-[14px] text-slate-500 mt-1">
              Les créatifs les mieux notés par les entreprises africaines cette semaine.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onExploreTalents()}
            className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1D63FF] hover:text-[#1351DF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Voir tous les talents</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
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

          {/* Horizontal Touch-Friendly Carousel with Roomy Elevated Cards */}
          <div
            ref={carouselRef}
            className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory py-4 -my-4 px-1"
          >
            {TALENTS.map((talent, idx) => (
              <motion.div
                key={talent.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ type: 'spring', stiffness: 280, damping: 24, delay: Math.min(idx * 0.06, 0.3) }}
                className="snap-start shrink-0 w-[300px] sm:w-[325px]"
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
      {/* 4. COMMENT ÇA MARCHE ? (Split Blue Enterprises / Orange Creatives)*/}
      {/* ================================================================= */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-slate-200/70 bg-gradient-to-r from-[#EEF4FF] via-[#F7F9FD] to-[#FFF4E9] px-5 sm:px-8 py-8"
        >
          <h2 className="font-display font-bold text-[21px] sm:text-[24px] text-[#0B1736] text-center tracking-tight">
            Comment ça marche ?
          </h2>

          <div className="mt-7 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            {/* Pour les entreprises */}
            <div>
              <h3 className="font-display font-bold text-[16px] text-[#1D63FF] text-center mb-6">
                Pour les entreprises
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 relative">
                {BUSINESS_STEPS.map((step, i) => {
                  const Icon = step.icon;
                  return (
                    <motion.div
                      key={step.num}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 24, delay: i * 0.08 }}
                      className="group relative flex flex-col items-center text-center"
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
                        className="relative z-10 w-12 h-12 rounded-full bg-white shadow-[0_4px_14px_rgba(29,99,255,0.12)] border border-[#D8E6FF] text-[#1D63FF] flex items-center justify-center mb-3"
                      >
                        <Icon className="w-5 h-5" />
                      </motion.div>
                      <p className="text-[12.5px] font-semibold text-[#0B1736] leading-snug max-w-[120px]">
                        {step.num} {step.label}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Pour les créatifs */}
            <div className="lg:border-l lg:border-slate-200/80 lg:pl-10">
              <h3 className="font-display font-bold text-[16px] text-[#FF7A00] text-center mb-6">
                Pour les créatifs
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 relative">
                {CREATIVE_STEPS.map((step, i) => {
                  const Icon = step.icon;
                  return (
                    <motion.div
                      key={step.num}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 24, delay: 0.14 + i * 0.08 }}
                      className="group relative flex flex-col items-center text-center"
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
                        className="relative z-10 w-12 h-12 rounded-full bg-white shadow-[0_4px_14px_rgba(255,122,0,0.12)] border border-[#FFE0C2] text-[#FF7A00] flex items-center justify-center mb-3"
                      >
                        <Icon className="w-5 h-5" />
                      </motion.div>
                      <p className="text-[12.5px] font-semibold text-[#0B1736] leading-snug max-w-[120px]">
                        {step.num} {step.label}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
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
                  className="group flex items-start gap-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#1D63FF]/15 border border-[#4D8BFF]/30 text-[#5BA0FF] group-hover:bg-[#1D63FF] group-hover:text-white group-hover:scale-110 transition-all duration-200 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-[13.5px] text-white leading-snug">
                      {feat.title}
                    </h3>
                    <p className="mt-1 text-[11.5px] text-slate-300 leading-relaxed">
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

            <div className="relative z-10 flex items-center gap-2 mb-4">
              <h2 className="font-display font-bold text-[19px] text-white tracking-tight">
                Créatif du mois
              </h2>
              <Crown className="w-4.5 h-4.5 text-[#FBBF24] fill-[#FBBF24]" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeHonoree.id}
                initial={{ opacity: 0, x: 16, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -16, scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                className="relative z-10 flex flex-col sm:flex-row items-center gap-5 my-auto"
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

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {COUNTRIES.map((country, idx) => (
                <motion.div
                  key={country.code}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24, delay: idx * 0.06 }}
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
