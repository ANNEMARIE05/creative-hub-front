import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  LayoutDashboard,
  FolderKanban,
  Briefcase,
  FileText,
  MessageSquare,
  Wallet,
  BarChart3,
  Image as ImageIcon,
  Star,
  Heart,
  Sparkles,
  Store,
  GraduationCap,
  BookOpen,
  Crown,
  Sun,
  Moon,
  ChevronsLeft,
  ChevronsRight,
  Search,
  Bell,
  Mail,
  ChevronDown,
  ArrowRight,
  Bookmark,
  Check,
  ChevronRight,
  Palette,
  Share2,
  Globe,
  Send,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Plus,
} from 'lucide-react';
import {
  AppRoute,
  DASHBOARD_EVENTS,
  DASHBOARD_MESSAGES,
  DASHBOARD_PROJECTS,
  DASHBOARD_RECOMMENDED_MISSIONS,
  DASHBOARD_REVENUE_BREAKDOWN,
  DASHBOARD_REVENUE_SERIES,
  DASHBOARD_TASKS,
  DEFAULT_USER_AVATAR,
  DashboardMessage,
  DashboardProject,
  DashboardTask,
  TALENTS,
  TalentProfile,
  formatFcfa,
} from '../data/creativhubData';
import { CreativHubLogo } from './CreativHubLogo';
import { TiltCard } from './TiltCard';
import { DemoUser } from './Navbar';

type DashboardTab =
  | 'overview'
  | 'projects'
  | 'missions'
  | 'proposals'
  | 'messages'
  | 'payments'
  | 'stats'
  | 'portfolio'
  | 'reviews'
  | 'favorites';

interface DashboardPageProps {
  user: DemoUser;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onNavigatePublic: (route: AppRoute) => void;
  onSelectTalent: (talent: TalentProfile) => void;
  onLogout: () => void;
  favorites: string[];
}

const SPARKLINES: Record<string, string> = {
  blue: 'M2 24 L14 21 L24 23 L36 16 L48 18 L60 8 L72 15 L84 14',
  orange: 'M2 25 L16 20 L28 22 L40 13 L52 17 L64 11 L76 10 L84 13',
  green: 'M2 24 L14 20 L26 22 L38 14 L50 16 L62 6 L74 16 L84 13',
  purple: 'M2 23 L16 19 L28 21 L42 15 L56 17 L70 14 L84 9',
};

export const DashboardPage: React.FC<DashboardPageProps> = ({
  user,
  darkMode,
  onToggleDarkMode,
  onNavigatePublic,
  onSelectTalent,
  onLogout,
  favorites,
}) => {
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [revenuePeriod, setRevenuePeriod] = useState<'month' | 'quarter' | 'year'>('month');
  const [hoveredPointIdx, setHoveredPointIdx] = useState<number>(9);
  const [hoveredSliceIdx, setHoveredSliceIdx] = useState<number | null>(null);
  const [availableForWork, setAvailableForWork] = useState(true);

  const [projects, setProjects] = useState<DashboardProject[]>(DASHBOARD_PROJECTS);
  const [tasks, setTasks] = useState<DashboardTask[]>(DASHBOARD_TASKS);
  const [savedMissions, setSavedMissions] = useState<string[]>(['drm-1']);
  const [registeredEvents, setRegisteredEvents] = useState<string[]>([]);
  const [messages, setMessages] = useState<DashboardMessage[]>(DASHBOARD_MESSAGES);
  const [activeMsgId, setActiveMsgId] = useState<string>(DASHBOARD_MESSAGES[0].id);
  const [replyDraft, setReplyDraft] = useState('');
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const displayName = user.name || 'Dene Abdoul Gaffar';
  const shortName = displayName.length > 16 ? `${displayName.slice(0, 14)}…` : displayName;
  const userTitle = user.role === 'entreprise' ? 'Directeur Projet' : 'Graphiste';

  const aichaTalent = useMemo(
    () => TALENTS.find((t) => t.id === 'aicha-k') ?? TALENTS[0],
    []
  );

  const completedTasksCount = tasks.filter((t) => t.completed).length;
  const profileCompletion = Math.min(100, 80 + completedTasksCount * 5);

  const series = DASHBOARD_REVENUE_SERIES[revenuePeriod];
  const safeHoverIdx = Math.min(hoveredPointIdx, series.length - 1);
  const activePoint = series[safeHoverIdx] ?? series[0];

  // Build SVG coordinates for Revenue line chart (viewBox 520 x 195)
  const chartGeom = useMemo(() => {
    const padLeft = 42;
    const padRight = 18;
    const padTop = 24;
    const padBottom = 30;
    const width = 520;
    const height = 195;
    const plotW = width - padLeft - padRight;
    const plotH = height - padTop - padBottom;
    const maxVal = 400000;

    const coords = series.map((pt, i) => {
      const x =
        series.length === 1
          ? padLeft + plotW / 2
          : padLeft + (i / (series.length - 1)) * plotW;
      const y = padTop + plotH - (pt.value / maxVal) * plotH;
      return { ...pt, x, y };
    });

    const linePath = coords
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(' ');
    const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} Z`;

    return { coords, linePath, areaPath, padLeft, padTop, plotH, width, height };
  }, [series]);

  // Donut chart segments
  const donutSegments = useMemo(() => {
    const r = 56;
    const circumference = 2 * Math.PI * r;
    let cumulative = 0;
    return DASHBOARD_REVENUE_BREAKDOWN.map((item) => {
      const dash = (item.percent / 100) * circumference;
      const offset = -cumulative;
      cumulative += dash;
      return { ...item, dash, offset, circumference, r };
    });
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.client.toLowerCase().includes(q) ||
        p.status.toLowerCase().includes(q)
    );
  }, [projects, searchQuery]);

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const advanceProjectProgress = (id: string) => {
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const next = p.progress >= 100 ? 25 : Math.min(100, p.progress + 15);
        return {
          ...p,
          progress: next,
          status: next >= 90 ? 'En révision' : 'En cours',
        };
      })
    );
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyDraft.trim()) return;
    setMessages((prev) =>
      prev.map((m) =>
        m.id === activeMsgId
          ? {
              ...m,
              unread: false,
              preview: replyDraft.trim(),
              time: "À l'instant",
              thread: [
                ...m.thread,
                { from: 'me', text: replyDraft.trim(), time: "À l'instant" },
              ],
            }
          : m
      )
    );
    setReplyDraft('');
  };

  const unreadMessagesCount = messages.filter((m) => m.unread).length + 6;
  const activeConversation = messages.find((m) => m.id === activeMsgId) ?? messages[0];

  const mainMenuItems: {
    id: DashboardTab;
    label: string;
    icon: React.FC<{ className?: string }>;
    badge?: number;
  }[] = [
    { id: 'projects', label: 'Mes projets', icon: FolderKanban },
    { id: 'missions', label: 'Missions', icon: Briefcase },
    { id: 'proposals', label: 'Propositions', icon: FileText },
    { id: 'messages', label: 'Messagerie', icon: MessageSquare, badge: unreadMessagesCount },
    { id: 'payments', label: 'Paiements', icon: Wallet },
    { id: 'stats', label: 'Statistiques', icon: BarChart3 },
    { id: 'portfolio', label: 'Mon portfolio', icon: ImageIcon },
    { id: 'reviews', label: 'Avis et recommandations', icon: Star },
    { id: 'favorites', label: 'Favoris', icon: Heart },
  ];

  const toolItems: {
    label: string;
    icon: React.FC<{ className?: string }>;
    isNew?: boolean;
    action: () => void;
  }[] = [
    { label: 'IA CreativHub', icon: Sparkles, isNew: true, action: () => setActiveTab('proposals') },
    { label: 'Marketplace', icon: Store, action: () => onNavigatePublic('talents') },
    { label: 'Academy', icon: GraduationCap, action: () => onNavigatePublic('formations') },
    { label: 'Ressources', icon: BookOpen, action: () => onNavigatePublic('formations') },
  ];

  const SidebarContent = (
    <div className="flex flex-col h-full bg-[#051029] text-slate-300 select-none">
      {/* Logo */}
      <div className={`px-4 pt-5 pb-4 flex items-center ${sidebarCollapsed ? 'justify-center' : 'justify-between'}`}>
        <button
          type="button"
          onClick={() => onNavigatePublic('accueil')}
          title="Retour au site public CreativHub Africa"
          className="cursor-pointer text-left"
        >
          <CreativHubLogo size="sm" showSubtext={!sidebarCollapsed} />
        </button>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden p-1.5 text-slate-400 hover:text-white cursor-pointer"
          aria-label="Fermer le menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Primary Tableau de bord button */}
      <div className="px-3 mb-4">
        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            setActiveTab('overview');
            setMobileMenuOpen(false);
          }}
          className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-semibold text-[13.5px] transition-all cursor-pointer ${
            activeTab === 'overview'
              ? 'bg-gradient-to-r from-[#1D63FF] to-[#1351DF] text-white shadow-[0_8px_20px_rgba(29,99,255,0.4)]'
              : 'text-slate-300 hover:bg-white/8 hover:text-white'
          } ${sidebarCollapsed ? 'justify-center px-0' : ''}`}
        >
          <LayoutDashboard className="w-4.5 h-4.5 shrink-0" />
          {!sidebarCollapsed && <span className="whitespace-nowrap">Tableau de bord</span>}
        </motion.button>
      </div>

      {/* Scrollable menu lists */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-3 space-y-5">
        <div>
          {!sidebarCollapsed && (
            <div className="px-3 mb-2 text-[10.5px] font-semibold tracking-wider text-slate-500">
              MENU PRINCIPAL
            </div>
          )}
          <nav className="space-y-0.5">
            {mainMenuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  title={sidebarCollapsed ? item.label : undefined}
                  className={`relative w-full flex items-center gap-3 px-3 py-2 rounded-xl text-[13px] font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-white/12 text-white font-semibold'
                      : 'text-slate-300/90 hover:bg-white/6 hover:text-white'
                  } ${sidebarCollapsed ? 'justify-center px-0' : 'justify-between'}`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#5BA0FF]' : 'text-slate-400'}`} />
                    {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                  </span>
                  {!sidebarCollapsed && item.badge && (
                    <span className="px-1.5 py-0.5 min-w-[20px] text-center rounded-full bg-[#FF7A00] text-white text-[10.5px] font-bold tabular-nums">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div>
          {!sidebarCollapsed && (
            <div className="px-3 mb-2 text-[10.5px] font-semibold tracking-wider text-slate-500">
              OUTILS
            </div>
          )}
          <nav className="space-y-0.5">
            {toolItems.map((tool) => {
              const Icon = tool.icon;
              return (
                <button
                  key={tool.label}
                  type="button"
                  onClick={() => {
                    tool.action();
                    setMobileMenuOpen(false);
                  }}
                  title={sidebarCollapsed ? tool.label : undefined}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-[13px] font-medium text-slate-300/90 hover:bg-white/6 hover:text-white transition-colors cursor-pointer ${
                    sidebarCollapsed ? 'justify-center px-0' : 'justify-between'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon className="w-4 h-4 text-slate-400 shrink-0" />
                    {!sidebarCollapsed && <span className="truncate">{tool.label}</span>}
                  </span>
                  {!sidebarCollapsed && tool.isNew && (
                    <span className="px-2 py-0.5 rounded-full bg-[#FF7A00] text-white text-[10px] font-semibold">
                      Nouveau
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Devenez Premium promo card */}
        {!sidebarCollapsed && (
          <motion.div
            whileHover={{ y: -2 }}
            className="mx-0.5 rounded-2xl bg-gradient-to-br from-[#1342B8] via-[#1038A2] to-[#0B2268] p-4 border border-white/15 shadow-[0_12px_28px_rgba(0,0,0,0.28)]"
          >
            <div className="flex items-center gap-2 text-white font-display font-bold text-[14px]">
              <Crown className="w-4 h-4 text-[#FBBF24] fill-[#FBBF24] shrink-0" />
              <span>Devenez Premium</span>
            </div>
            <p className="mt-1.5 text-[11.5px] text-blue-100/85 leading-relaxed">
              Plus de visibilité, plus d&apos;opportunités.
            </p>
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onNavigatePublic('tarifs')}
              className="mt-3 w-full py-2 px-3 rounded-lg bg-[#2872FF] hover:bg-[#3A7FFF] text-white text-[12px] font-semibold inline-flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer"
            >
              <span>Passer Premium</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.button>
          </motion.div>
        )}
      </div>

      {/* Bottom controls: Light/Dark switch + Collapse */}
      <div className="p-3 border-t border-white/10 space-y-1.5">
        <button
          type="button"
          onClick={onToggleDarkMode}
          className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-[12.5px] font-medium text-slate-300 hover:bg-white/6 hover:text-white transition-colors cursor-pointer ${
            sidebarCollapsed ? 'justify-center px-0' : 'justify-between'
          }`}
        >
          <span className="flex items-center gap-2.5">
            {darkMode ? (
              <Moon className="w-4 h-4 text-[#5BA0FF]" />
            ) : (
              <Sun className="w-4 h-4 text-[#FBBF24]" />
            )}
            {!sidebarCollapsed && <span>{darkMode ? 'Mode sombre' : 'Mode clair'}</span>}
          </span>
          {!sidebarCollapsed && (
            <span
              className={`w-9 h-5 rounded-full p-0.5 transition-colors flex items-center ${
                darkMode ? 'bg-slate-600 justify-start' : 'bg-[#1D63FF] justify-end'
              }`}
            >
              <motion.span
                layout
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                className="w-4 h-4 rounded-full bg-white shadow"
              />
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setSidebarCollapsed((c) => !c)}
          className={`hidden lg:flex w-full items-center gap-2.5 px-3 py-2 rounded-xl text-[12.5px] font-medium text-slate-400 hover:text-white hover:bg-white/6 transition-colors cursor-pointer ${
            sidebarCollapsed ? 'justify-center px-0' : ''
          }`}
        >
          {sidebarCollapsed ? (
            <ChevronsRight className="w-4 h-4" />
          ) : (
            <>
              <ChevronsLeft className="w-4 h-4" />
              <span>Réduire le menu</span>
            </>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F3F6FB] dark:bg-[#070E20] text-[#0B1736] dark:text-slate-100 transition-colors duration-300">
      {/* Desktop Collapsible Left Sidebar */}
      <motion.aside
        animate={{ width: sidebarCollapsed ? 78 : 238 }}
        transition={{ type: 'spring', stiffness: 320, damping: 30 }}
        className="hidden lg:block sticky top-0 h-screen shrink-0 z-30 shadow-[4px_0_24px_rgba(5,16,41,0.12)]"
      >
        {SidebarContent}
      </motion.aside>

      {/* Mobile Drawer Sidebar */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#051029]/65 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{ type: 'spring', stiffness: 360, damping: 32 }}
              className="relative w-[250px] max-w-[82vw] h-full z-10 shadow-2xl"
            >
              {SidebarContent}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Dashboard Header */}
        <header className="sticky top-0 z-20 bg-[#F3F6FB]/90 dark:bg-[#070E20]/90 backdrop-blur-md border-b border-slate-200/70 dark:border-slate-800/80 px-4 sm:px-7 py-4">
          <div className="max-w-[1400px] mx-auto flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Ouvrir le menu"
                className="lg:hidden p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div>
                <h1 className="font-display font-bold text-[20px] sm:text-[23px] text-[#0B1736] dark:text-white leading-tight flex items-center gap-2">
                  <span>Bonjour {displayName}</span>
                  <motion.span
                    animate={{ rotate: [0, 18, -10, 14, 0] }}
                    transition={{ duration: 1.4, delay: 0.4, ease: 'easeInOut' }}
                    className="inline-block origin-bottom-right"
                    aria-hidden="true"
                  >
                    👋
                  </motion.span>
                </h1>
                <p className="text-[12.5px] sm:text-[13px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Voici ce qui se passe aujourd&apos;hui sur CreativHub Africa.
                </p>
              </div>
            </div>

            {/* Search bar + Notifications + User Menu */}
            <div className="flex items-center gap-3 sm:gap-4 flex-1 sm:flex-initial justify-end">
              <div className="hidden md:flex items-center bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-xl px-3.5 py-2.5 w-[280px] xl:w-[340px] shadow-xs focus-within:ring-2 focus-within:ring-[#1D63FF]/30 focus-within:border-[#1D63FF] transition-all">
                <Search className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher une mission, un talent..."
                  aria-label="Rechercher dans le tableau de bord"
                  className="w-full pl-2.5 text-[13.5px] bg-transparent text-[#0B1736] dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
                />
              </div>

              {/* Notification Bell */}
              <div className="relative">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.07 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => {
                    setNotificationsOpen((o) => !o);
                    setProfileMenuOpen(false);
                  }}
                  aria-label="Notifications"
                  className="relative p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-[#1D63FF] shadow-xs cursor-pointer"
                >
                  <Bell className="w-4.5 h-4.5" />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#FF7A00] ring-2 ring-white dark:ring-slate-900" />
                </motion.button>

                <AnimatePresence>
                  {notificationsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.96 }}
                      className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl p-4 z-40"
                    >
                      <div className="font-display font-bold text-[14px] mb-3">
                        Notifications récentes
                      </div>
                      <div className="space-y-3 text-[12.5px]">
                        <div className="p-2.5 rounded-xl bg-blue-50/70 dark:bg-blue-950/40">
                          <p className="font-semibold text-[#0B1736] dark:text-white">
                            Paiement reçu · 185 000 FCFA
                          </p>
                          <p className="text-slate-500 dark:text-slate-400 mt-0.5">
                            Glow Beauty a validé votre acompte via Wave.
                          </p>
                        </div>
                        <div className="p-2.5 rounded-xl bg-orange-50/70 dark:bg-orange-950/30">
                          <p className="font-semibold text-[#0B1736] dark:text-white">
                            Nouvelle mission recommandée
                          </p>
                          <p className="text-slate-500 dark:text-slate-400 mt-0.5">
                            Création de logo pour salon à Abidjan · 80k–120k FCFA
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Messages shortcut */}
              <motion.button
                type="button"
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => setActiveTab('messages')}
                aria-label="Ouvrir la messagerie"
                className="relative p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-[#1D63FF] shadow-xs cursor-pointer"
              >
                <Mail className="w-4.5 h-4.5" />
                <span className="absolute -top-1 -right-1 px-1.5 min-w-[18px] h-[18px] rounded-full bg-[#FF7A00] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {unreadMessagesCount}
                </span>
              </motion.button>

              {/* Profile dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setProfileMenuOpen((o) => !o);
                    setNotificationsOpen(false);
                  }}
                  className="flex items-center gap-2.5 pl-1.5 pr-2.5 py-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs hover:border-[#1D63FF]/50 transition-colors cursor-pointer"
                >
                  <div className="relative">
                    <img
                      src={DEFAULT_USER_AVATAR}
                      alt={displayName}
                      referrerPolicy="no-referrer"
                      className="w-9 h-9 rounded-full object-cover object-top"
                    />
                  </div>
                  <div className="hidden sm:block text-left leading-tight">
                    <div className="text-[13px] font-bold text-[#0B1736] dark:text-white whitespace-nowrap">
                      {shortName}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {userTitle}
                    </div>
                  </div>
                  <ChevronDown className="w-4 h-4 text-slate-400 hidden sm:block" />
                </button>

                <AnimatePresence>
                  {profileMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.96 }}
                      className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl py-2 z-40"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setProfileMenuOpen(false);
                          onNavigatePublic('accueil');
                        }}
                        className="w-full px-4 py-2.5 text-left text-[13px] font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2.5 cursor-pointer"
                      >
                        <ExternalLink className="w-4 h-4 text-[#1D63FF]" />
                        <span>Voir le site public</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setProfileMenuOpen(false);
                          onLogout();
                        }}
                        className="w-full px-4 py-2.5 text-left text-[13px] font-medium text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 flex items-center gap-2.5 cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Se déconnecter</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </header>

        {/* Main Scrollable Viewport */}
        <main className="flex-1 px-4 sm:px-7 py-6 max-w-[1400px] w-full mx-auto">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div
                key="tab-overview"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start"
              >
                {/* CENTER COLUMN (8 cols) */}
                <div className="xl:col-span-8 space-y-7">
                  {/* 4 KPI Cards with animated SVG sparklines + 3D Tilt */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      {
                        label: 'Projets en cours',
                        value: '12',
                        delta: '↑ 20% ce mois',
                        icon: FolderKanban,
                        iconBg: '#1D63FF',
                        stroke: '#1D63FF',
                        spark: SPARKLINES.blue,
                        onClick: () => setActiveTab('projects'),
                      },
                      {
                        label: 'Propositions envoyées',
                        value: '18',
                        delta: '↑ 12% ce mois',
                        icon: FileText,
                        iconBg: '#FF7A00',
                        stroke: '#FF7A00',
                        spark: SPARKLINES.orange,
                        onClick: () => setActiveTab('proposals'),
                      },
                      {
                        label: 'Revenus ce mois',
                        value: '320 000 FCFA',
                        delta: '↑ 18% ce mois',
                        icon: Wallet,
                        iconBg: '#16A34A',
                        stroke: '#16A34A',
                        spark: SPARKLINES.green,
                        onClick: () => setActiveTab('payments'),
                      },
                      {
                        label: 'Avis moyens',
                        value: '4,8 / 5',
                        delta: '↑ 0,3 ce mois',
                        icon: Star,
                        iconBg: '#7C3AED',
                        stroke: '#7C3AED',
                        spark: SPARKLINES.purple,
                        onClick: () => setActiveTab('reviews'),
                      },
                    ].map((kpi, idx) => {
                      const Icon = kpi.icon;
                      return (
                        <motion.div
                          key={kpi.label}
                          initial={{ opacity: 0, y: 18 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 24, delay: idx * 0.06 }}
                        >
                          <TiltCard
                            maxTilt={6}
                            onClick={kpi.onClick}
                            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 card-depth cursor-pointer h-full"
                          >
                            <div className="flex items-start gap-3">
                              <div
                                className="w-11 h-11 rounded-xl text-white flex items-center justify-center shrink-0 shadow-md"
                                style={{ backgroundColor: kpi.iconBg }}
                              >
                                <Icon className="w-5 h-5" />
                              </div>
                              <div className="min-w-0">
                                <div className="text-[12px] text-slate-500 dark:text-slate-400 font-medium truncate">
                                  {kpi.label}
                                </div>
                                <div className="font-display font-extrabold text-[18px] text-[#0B1736] dark:text-white tabular-nums mt-0.5 whitespace-nowrap">
                                  {kpi.value}
                                </div>
                              </div>
                            </div>

                            <div className="mt-3.5 flex items-end justify-between gap-2">
                              <span className="text-[11.5px] font-semibold text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
                                {kpi.delta}
                              </span>
                              <svg viewBox="0 0 86 28" className="w-[74px] h-[24px] shrink-0 overflow-visible">
                                <motion.path
                                  d={kpi.spark}
                                  fill="none"
                                  stroke={kpi.stroke}
                                  strokeWidth="2.2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  initial={{ pathLength: 0, opacity: 0.4 }}
                                  animate={{ pathLength: 1, opacity: 1 }}
                                  transition={{ duration: 1.1, delay: 0.2 + idx * 0.1, ease: 'easeOut' }}
                                />
                              </svg>
                            </div>
                          </TiltCard>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* VUE D'ENSEMBLE: Dark Revenue Line Chart + Donut Breakdown */}
                  <div>
                    <h2 className="font-display font-bold text-[19px] text-[#0B1736] dark:text-white mb-4">
                      Vue d&apos;ensemble
                    </h2>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                      {/* Dark Navy Glowing Line Chart */}
                      <div className="lg:col-span-7 rounded-2xl bg-gradient-to-br from-[#06122F] via-[#091A42] to-[#050F26] text-white p-5 shadow-[0_18px_40px_rgba(5,16,41,0.22)] border border-white/10">
                        <div className="flex items-center justify-between gap-3 mb-3">
                          <h3 className="font-display font-semibold text-[15.5px]">
                            Évolution de mes revenus
                          </h3>
                          <select
                            value={revenuePeriod}
                            onChange={(e) => {
                              setRevenuePeriod(e.target.value as 'month' | 'quarter' | 'year');
                              setHoveredPointIdx(0);
                            }}
                            aria-label="Période des revenus"
                            className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 text-[12px] font-medium text-white focus:outline-none cursor-pointer"
                          >
                            <option value="month" className="text-slate-900">Ce mois</option>
                            <option value="quarter" className="text-slate-900">3 derniers mois</option>
                            <option value="year" className="text-slate-900">Cette année</option>
                          </select>
                        </div>

                        <div className="relative">
                          <svg
                            viewBox={`0 0 ${chartGeom.width} ${chartGeom.height}`}
                            className="w-full h-auto overflow-visible"
                          >
                            <defs>
                              <linearGradient id="revAreaGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#1D63FF" stopOpacity="0.42" />
                                <stop offset="100%" stopColor="#1D63FF" stopOpacity="0" />
                              </linearGradient>
                              <filter id="revGlow" x="-20%" y="-20%" width="140%" height="140%">
                                <feGaussianBlur stdDeviation="3.5" result="blur" />
                                <feMerge>
                                  <feMergeNode in="blur" />
                                  <feMergeNode in="SourceGraphic" />
                                </feMerge>
                              </filter>
                            </defs>

                            {/* Horizontal grid lines + Y labels */}
                            {[0, 100000, 200000, 300000, 400000].map((tick) => {
                              const y =
                                chartGeom.padTop +
                                chartGeom.plotH -
                                (tick / 400000) * chartGeom.plotH;
                              return (
                                <g key={tick}>
                                  <line
                                    x1={chartGeom.padLeft}
                                    y1={y}
                                    x2={chartGeom.width - 14}
                                    y2={y}
                                    stroke="rgba(148,163,184,0.14)"
                                    strokeDasharray="3 4"
                                  />
                                  <text
                                    x={chartGeom.padLeft - 8}
                                    y={y + 4}
                                    textAnchor="end"
                                    className="fill-slate-400 text-[10px] tabular-nums"
                                  >
                                    {tick === 0 ? '0' : `${tick / 1000}k`}
                                  </text>
                                </g>
                              );
                            })}

                            {/* Area fill */}
                            <motion.path
                              key={`area-${revenuePeriod}`}
                              d={chartGeom.areaPath}
                              fill="url(#revAreaGrad)"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ duration: 0.7 }}
                            />

                            {/* Glowing Line */}
                            <motion.path
                              key={`line-${revenuePeriod}`}
                              d={chartGeom.linePath}
                              fill="none"
                              stroke="#3B82F6"
                              strokeWidth="2.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              filter="url(#revGlow)"
                              initial={{ pathLength: 0 }}
                              animate={{ pathLength: 1 }}
                              transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
                            />

                            {/* Active vertical guide */}
                            {chartGeom.coords[safeHoverIdx] && (
                              <line
                                x1={chartGeom.coords[safeHoverIdx].x}
                                y1={chartGeom.coords[safeHoverIdx].y}
                                x2={chartGeom.coords[safeHoverIdx].x}
                                y2={chartGeom.padTop + chartGeom.plotH}
                                stroke="rgba(96,165,250,0.45)"
                                strokeDasharray="3 3"
                              />
                            )}

                            {/* Interactive Points */}
                            {chartGeom.coords.map((pt, idx) => {
                              const isSelected = idx === safeHoverIdx;
                              return (
                                <g
                                  key={`${revenuePeriod}-${idx}`}
                                  onMouseEnter={() => setHoveredPointIdx(idx)}
                                  onClick={() => setHoveredPointIdx(idx)}
                                  className="cursor-pointer"
                                >
                                  <circle cx={pt.x} cy={pt.y} r="12" fill="transparent" />
                                  <circle
                                    cx={pt.x}
                                    cy={pt.y}
                                    r={isSelected ? 5.5 : 3}
                                    fill={isSelected ? '#FFFFFF' : '#60A5FA'}
                                    stroke={isSelected ? '#1D63FF' : '#091A42'}
                                    strokeWidth={isSelected ? 2.8 : 1.5}
                                  />
                                  {pt.label && (
                                    <text
                                      x={pt.x}
                                      y={chartGeom.height - 6}
                                      textAnchor="middle"
                                      className="fill-slate-400 text-[10px]"
                                    >
                                      {pt.label}
                                    </text>
                                  )}
                                </g>
                              );
                            })}
                          </svg>

                          {/* Floating White Tooltip synced with active point */}
                          {chartGeom.coords[safeHoverIdx] && (
                            <motion.div
                              layout
                              transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                              style={{
                                left: `${Math.min(72, Math.max(12, (chartGeom.coords[safeHoverIdx].x / chartGeom.width) * 100))}%`,
                                top: `${Math.max(4, (chartGeom.coords[safeHoverIdx].y / chartGeom.height) * 100 - 28)}%`,
                              }}
                              className="pointer-events-none absolute -translate-x-1/2 bg-white text-[#0B1736] rounded-xl px-3 py-1.5 shadow-[0_10px_25px_rgba(0,0,0,0.35)] border border-slate-100"
                            >
                              <div className="text-[10.5px] text-slate-500 font-medium leading-none">
                                {activePoint.dateLabel}
                              </div>
                              <div className="font-display font-extrabold text-[13px] tabular-nums whitespace-nowrap mt-0.5">
                                {formatFcfa(activePoint.value)}
                              </div>
                            </motion.div>
                          )}
                        </div>
                      </div>

                      {/* Donut Chart: Répartition des revenus */}
                      <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 card-depth flex flex-col justify-between">
                        <h3 className="font-display font-semibold text-[15.5px] text-[#0B1736] dark:text-white">
                          Répartition des revenus
                        </h3>

                        <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center justify-between gap-4 my-auto pt-3">
                          <div className="relative w-[148px] h-[148px] shrink-0 flex items-center justify-center">
                            <svg viewBox="0 0 148 148" className="w-full h-full -rotate-90">
                              {donutSegments.map((seg, idx) => {
                                const isHovered = hoveredSliceIdx === idx;
                                return (
                                  <motion.circle
                                    key={seg.label}
                                    cx="74"
                                    cy="74"
                                    r={seg.r}
                                    fill="none"
                                    stroke={seg.color}
                                    strokeWidth={isHovered ? 24 : 20}
                                    strokeDasharray={`${seg.dash} ${seg.circumference}`}
                                    strokeDashoffset={seg.offset}
                                    initial={{ strokeDasharray: `0 ${seg.circumference}` }}
                                    animate={{ strokeDasharray: `${seg.dash} ${seg.circumference}` }}
                                    transition={{ duration: 0.9, delay: idx * 0.12, ease: 'easeOut' }}
                                    onMouseEnter={() => setHoveredSliceIdx(idx)}
                                    onMouseLeave={() => setHoveredSliceIdx(null)}
                                    className="cursor-pointer transition-[stroke-width] duration-200"
                                  />
                                );
                              })}
                            </svg>

                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                              <span className="font-display font-extrabold text-[18px] text-[#0B1736] dark:text-white tabular-nums leading-none">
                                {hoveredSliceIdx !== null
                                  ? `${Math.round(DASHBOARD_REVENUE_BREAKDOWN[hoveredSliceIdx].amount / 1000)}K`
                                  : '320K'}
                              </span>
                              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                                {hoveredSliceIdx !== null
                                  ? DASHBOARD_REVENUE_BREAKDOWN[hoveredSliceIdx].label
                                  : 'FCFA'}
                              </span>
                            </div>
                          </div>

                          <div className="flex-1 w-full space-y-2.5">
                            {DASHBOARD_REVENUE_BREAKDOWN.map((item, idx) => (
                              <div
                                key={item.label}
                                onMouseEnter={() => setHoveredSliceIdx(idx)}
                                onMouseLeave={() => setHoveredSliceIdx(null)}
                                className={`flex items-center justify-between gap-2 text-[13px] px-2 py-1 rounded-lg transition-colors cursor-pointer ${
                                  hoveredSliceIdx === idx
                                    ? 'bg-slate-100 dark:bg-slate-800'
                                    : ''
                                }`}
                              >
                                <span className="flex items-center gap-2 min-w-0">
                                  <span
                                    className="w-2.5 h-2.5 rounded-full shrink-0"
                                    style={{ backgroundColor: item.color }}
                                  />
                                  <span className="text-slate-600 dark:text-slate-300 truncate">
                                    {item.label}
                                  </span>
                                </span>
                                <span className="font-bold text-[#0B1736] dark:text-white tabular-nums">
                                  {item.percent}%
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* MES PROJETS EN COURS (4 Rich Visual Cards) */}
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <h2 className="font-display font-bold text-[19px] text-[#0B1736] dark:text-white">
                        Mes projets en cours
                      </h2>
                      <button
                        type="button"
                        onClick={() => setActiveTab('projects')}
                        className="group inline-flex items-center gap-1 text-[13px] font-semibold text-[#1D63FF] hover:text-[#1351DF] cursor-pointer"
                      >
                        <span>Voir tous mes projets</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {filteredProjects.map((project, idx) => {
                        const badgeColor =
                          project.status === 'En révision'
                            ? 'bg-[#FF7A00]'
                            : project.status === 'Nouveau'
                              ? 'bg-[#16A34A]'
                              : 'bg-[#1D63FF]';
                        return (
                          <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ type: 'spring', stiffness: 280, damping: 24, delay: idx * 0.06 }}
                          >
                            <TiltCard
                              maxTilt={6}
                              onClick={() => advanceProjectProgress(project.id)}
                              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden card-depth cursor-pointer h-full flex flex-col justify-between"
                            >
                              <div>
                                <div className="relative h-32 overflow-hidden bg-slate-100 dark:bg-slate-800">
                                  <img
                                    src={project.image}
                                    alt={project.title}
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover/tilt:scale-110"
                                  />
                                  <span
                                    className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-md text-[11px] font-semibold text-white shadow ${badgeColor}`}
                                  >
                                    {project.status}
                                  </span>
                                </div>

                                <div className="p-3.5">
                                  <h3 className="font-display font-bold text-[14px] text-[#0B1736] dark:text-white leading-snug line-clamp-2 min-h-[38px]">
                                    {project.title}
                                  </h3>
                                  <p className="mt-1 text-[12px] text-slate-500 dark:text-slate-400">
                                    Client : {project.client}
                                  </p>
                                </div>
                              </div>

                              <div className="px-3.5 pb-3.5">
                                <div className="flex items-center gap-2.5">
                                  <div className="flex-1 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                                    <motion.div
                                      initial={{ width: 0 }}
                                      animate={{ width: `${project.progress}%` }}
                                      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                                      className="h-full rounded-full bg-gradient-to-r from-[#1D63FF] to-[#4D8BFF]"
                                    />
                                  </div>
                                  <span className="text-[12px] font-bold text-[#0B1736] dark:text-white tabular-nums">
                                    {project.progress}%
                                  </span>
                                </div>
                                <div className="mt-2 text-[11px] text-slate-400">
                                  Échéance : {project.deadline}
                                </div>
                              </div>
                            </TiltCard>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>

                  {/* MISSIONS RECOMMANDÉES POUR VOUS */}
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <h2 className="font-display font-bold text-[19px] text-[#0B1736] dark:text-white">
                        Missions recommandées pour vous
                      </h2>
                      <button
                        type="button"
                        onClick={() => onNavigatePublic('missions')}
                        className="group inline-flex items-center gap-1 text-[13px] font-semibold text-[#1D63FF] hover:text-[#1351DF] cursor-pointer"
                      >
                        <span>Voir toutes les missions</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {DASHBOARD_RECOMMENDED_MISSIONS.map((m, idx) => {
                        const isSaved = savedMissions.includes(m.id);
                        const Icon =
                          m.iconKey === 'palette'
                            ? Palette
                            : m.iconKey === 'social'
                              ? Share2
                              : Globe;
                        return (
                          <motion.div
                            key={m.id}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 + idx * 0.06 }}
                          >
                            <TiltCard
                              maxTilt={5}
                              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 card-depth h-full flex flex-col justify-between"
                            >
                              <div>
                                <div className="flex items-start justify-between gap-2.5">
                                  <div className="flex items-start gap-3">
                                    <div
                                      className="w-10 h-10 rounded-xl text-white flex items-center justify-center shrink-0 shadow-sm"
                                      style={{ backgroundColor: m.accentColor }}
                                    >
                                      <Icon className="w-5 h-5" />
                                    </div>
                                    <div>
                                      <h3 className="font-display font-bold text-[14px] text-[#0B1736] dark:text-white leading-snug">
                                        {m.title}
                                      </h3>
                                      <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">
                                        {m.location}
                                      </p>
                                    </div>
                                  </div>
                                  <motion.button
                                    type="button"
                                    whileTap={{ scale: 0.8 }}
                                    onClick={() =>
                                      setSavedMissions((prev) =>
                                        prev.includes(m.id)
                                          ? prev.filter((x) => x !== m.id)
                                          : [...prev, m.id]
                                      )
                                    }
                                    aria-label="Enregistrer cette mission"
                                    className="p-1 text-slate-400 hover:text-[#1D63FF] cursor-pointer"
                                  >
                                    <Bookmark
                                      className={`w-4 h-4 ${
                                        isSaved ? 'fill-[#1D63FF] text-[#1D63FF]' : ''
                                      }`}
                                    />
                                  </motion.button>
                                </div>

                                <div className="mt-3 text-[12px] text-slate-500 dark:text-slate-400 font-medium">
                                  {m.tags.join(' · ')}
                                </div>
                              </div>

                              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                                <span className="font-display font-bold text-[13.5px] text-[#0B1736] dark:text-white tabular-nums">
                                  {m.budgetLabel}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onNavigatePublic('missions')}
                                  className="text-[12px] font-semibold text-[#1D63FF] hover:underline cursor-pointer"
                                >
                                  Postuler
                                </button>
                              </div>
                            </TiltCard>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* RIGHT RAIL COLUMN (4 cols) */}
                <aside className="xl:col-span-4 space-y-5">
                  {/* Dark Navy "Mon profil" Card */}
                  <TiltCard
                    maxTilt={4}
                    className="rounded-2xl bg-gradient-to-br from-[#071535] via-[#0B1D47] to-[#050F26] text-white p-5 shadow-[0_18px_40px_rgba(5,16,41,0.22)] border border-white/10"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="font-display font-semibold text-[15.5px]">Mon profil</h2>
                      <button
                        type="button"
                        onClick={() => setActiveTab('portfolio')}
                        className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#60A5FA] hover:text-white transition-colors cursor-pointer"
                      >
                        <span>Voir mon profil</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-4">
                      <img
                        src={DEFAULT_USER_AVATAR}
                        alt={displayName}
                        referrerPolicy="no-referrer"
                        className="w-[74px] h-[74px] rounded-full object-cover object-top ring-2 ring-white/20 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h3 className="font-display font-bold text-[16.5px] truncate">
                            {displayName}
                          </h3>
                          <svg viewBox="0 0 20 20" className="w-4 h-4 text-[#3B82F6] shrink-0" fill="currentColor">
                            <path
                              fillRule="evenodd"
                              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                        <p className="text-[12.5px] text-slate-300 mt-0.5">{userTitle}</p>
                        <p className="text-[12px] text-slate-400">Abidjan, Côte d&apos;Ivoire</p>
                        <button
                          type="button"
                          onClick={() => setAvailableForWork((v) => !v)}
                          className={`mt-2 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                            availableForWork
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                              : 'bg-amber-500/20 text-amber-300 border border-amber-400/30'
                          }`}
                        >
                          {availableForWork ? 'Disponible pour mission' : 'Occupé cette semaine'}
                        </button>
                      </div>
                    </div>

                    <div className="mt-5">
                      <div className="flex items-center justify-between text-[12px] mb-1.5">
                        <span className="text-slate-300">Profil complété à</span>
                        <span className="font-bold text-white tabular-nums">{profileCompletion}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                        <motion.div
                          animate={{ width: `${profileCompletion}%` }}
                          transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                          className="h-full rounded-full bg-gradient-to-r from-[#1D63FF] to-[#5BA0FF]"
                        />
                      </div>
                    </div>
                  </TiltCard>

                  {/* Mes tâches interactive checklist */}
                  <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 card-depth">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="font-display font-bold text-[16px] text-[#0B1736] dark:text-white">
                        Mes tâches
                      </h2>
                      <button
                        type="button"
                        onClick={() =>
                          setTasks((prev) => [
                            ...prev,
                            {
                              id: `dt-${Date.now()}`,
                              title: 'Préparer maquette client Abidjan',
                              dueLabel: 'Demain',
                              completed: false,
                            },
                          ])
                        }
                        className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#1D63FF] hover:underline cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Ajouter</span>
                      </button>
                    </div>

                    <div className="space-y-3">
                      {tasks.map((task) => (
                        <button
                          key={task.id}
                          type="button"
                          onClick={() => toggleTask(task.id)}
                          className="w-full flex items-center justify-between gap-3 text-left group cursor-pointer"
                        >
                          <span className="flex items-center gap-3 min-w-0">
                            <motion.span
                              animate={{ scale: task.completed ? [0.8, 1.15, 1] : 1 }}
                              className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                                task.completed
                                  ? 'bg-emerald-500 border-emerald-500 text-white'
                                  : 'border-slate-300 dark:border-slate-600 group-hover:border-[#1D63FF]'
                              }`}
                            >
                              {task.completed && <Check className="w-3 h-3 stroke-[3]" />}
                            </motion.span>
                            <span
                              className={`text-[13px] truncate transition-colors ${
                                task.completed
                                  ? 'line-through text-slate-400'
                                  : 'text-[#0B1736] dark:text-slate-200 font-medium'
                              }`}
                            >
                              {task.title}
                            </span>
                          </span>
                          <span className="text-[11px] text-slate-400 whitespace-nowrap shrink-0">
                            {task.dueLabel}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Événements à venir */}
                  <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 card-depth">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="font-display font-bold text-[16px] text-[#0B1736] dark:text-white">
                        Événements à venir
                      </h2>
                      <button
                        type="button"
                        onClick={() => onNavigatePublic('formations')}
                        className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#1D63FF] hover:underline cursor-pointer"
                      >
                        <span>Voir agenda</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="space-y-4">
                      {DASHBOARD_EVENTS.map((evt) => {
                        const isRegistered = registeredEvents.includes(evt.id);
                        return (
                          <div key={evt.id} className="flex items-start gap-3.5">
                            <div className="w-12 rounded-xl bg-slate-100 dark:bg-slate-800 text-center py-2 shrink-0">
                              <div className="text-[10px] font-bold text-[#1D63FF] leading-none">
                                {evt.month}
                              </div>
                              <div className="font-display font-extrabold text-[18px] text-[#0B1736] dark:text-white leading-tight mt-0.5 tabular-nums">
                                {evt.day}
                              </div>
                            </div>

                            <div className="flex-1 min-w-0">
                              <h3 className="text-[13px] font-bold text-[#0B1736] dark:text-white leading-snug">
                                {evt.title}
                              </h3>
                              <div className="mt-1.5 flex items-center justify-between gap-2 text-[11.5px] text-slate-500 dark:text-slate-400">
                                <span>{evt.time}</span>
                                {evt.online ? (
                                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                                    En ligne
                                  </span>
                                ) : (
                                  <motion.button
                                    type="button"
                                    whileTap={{ scale: 0.94 }}
                                    onClick={() =>
                                      setRegisteredEvents((prev) =>
                                        prev.includes(evt.id)
                                          ? prev.filter((x) => x !== evt.id)
                                          : [...prev, evt.id]
                                      )
                                    }
                                    className={`px-3 py-1 rounded-lg text-[11.5px] font-semibold transition-colors cursor-pointer ${
                                      isRegistered
                                        ? 'bg-emerald-100 text-emerald-700'
                                        : 'bg-[#FF7A00] hover:bg-[#E86B00] text-white'
                                    }`}
                                  >
                                    {isRegistered ? 'Inscrit ✓' : "S'inscrire"}
                                  </motion.button>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Créatif du mois (MAI 2026) — Aïcha K. */}
                  <TiltCard
                    maxTilt={4}
                    className="rounded-2xl bg-gradient-to-br from-[#071535] via-[#131F3A] to-[#4A3217] text-white p-5 shadow-[0_18px_40px_rgba(7,21,53,0.22)] border border-white/10 overflow-hidden"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h2 className="font-display font-bold text-[15.5px] text-[#FBBF24]">
                        Créatif du mois
                      </h2>
                      <span className="text-[10.5px] font-bold tracking-wider text-amber-200/80">
                        MAI 2026
                      </span>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="relative w-[96px] h-[96px] flex items-center justify-center shrink-0">
                        <svg
                          viewBox="0 0 160 160"
                          className="animate-laurel absolute inset-0 w-full h-full text-[#E8B243]"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path d="M52 136C28 122 18 96 22 68C25 48 36 33 50 24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                          <path d="M108 136C132 122 142 96 138 68C135 48 124 33 110 24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                          <ellipse cx="26" cy="112" rx="8" ry="4" transform="rotate(-35 26 112)" fill="currentColor" />
                          <ellipse cx="18" cy="86" rx="8.5" ry="4" transform="rotate(-5 18 86)" fill="currentColor" />
                          <ellipse cx="24" cy="56" rx="8" ry="4" transform="rotate(28 24 56)" fill="currentColor" />
                          <ellipse cx="134" cy="112" rx="8" ry="4" transform="rotate(35 134 112)" fill="currentColor" />
                          <ellipse cx="142" cy="86" rx="8.5" ry="4" transform="rotate(5 142 86)" fill="currentColor" />
                          <ellipse cx="136" cy="56" rx="8" ry="4" transform="rotate(-28 136 56)" fill="currentColor" />
                        </svg>
                        <img
                          src={aichaTalent.avatar}
                          alt={aichaTalent.name}
                          referrerPolicy="no-referrer"
                          className="w-[66px] h-[66px] rounded-full object-cover object-top ring-2 ring-[#F5C754]"
                        />
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h3 className="font-display font-bold text-[16px]">{aichaTalent.name}</h3>
                          <svg viewBox="0 0 20 20" className="w-4 h-4 text-[#3B82F6]" fill="currentColor">
                            <path
                              fillRule="evenodd"
                              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                        <p className="text-[11.5px] text-amber-200/90 mt-0.5">
                          {aichaTalent.role} | {aichaTalent.country}
                        </p>
                        <p className="text-[11.5px] text-slate-300 mt-1 leading-snug">
                          Spécialiste en identité visuelle et design de marque.
                        </p>
                        <button
                          type="button"
                          onClick={() => onSelectTalent(aichaTalent)}
                          className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-white/30 hover:bg-white hover:text-[#0B1736] text-[11.5px] font-semibold transition-colors cursor-pointer"
                        >
                          <span>Découvrir son profil</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </TiltCard>
                </aside>
              </motion.div>
            )}

            {/* MESSAGERIE SUB-VIEW */}
            {activeTab === 'messages' && (
              <motion.div
                key="tab-messages"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[540px]"
              >
                <div className="md:col-span-4 border-r border-slate-200 dark:border-slate-800 p-4 space-y-2">
                  <h2 className="font-display font-bold text-[17px] px-2 mb-3">Messagerie</h2>
                  {messages.map((msg) => (
                    <button
                      key={msg.id}
                      type="button"
                      onClick={() => {
                        setActiveMsgId(msg.id);
                        setMessages((prev) =>
                          prev.map((m) => (m.id === msg.id ? { ...m, unread: false } : m))
                        );
                      }}
                      className={`w-full p-3 rounded-xl text-left flex items-start gap-3 transition-colors cursor-pointer ${
                        activeMsgId === msg.id
                          ? 'bg-[#EEF4FF] dark:bg-blue-950/50'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/70'
                      }`}
                    >
                      <img
                        src={msg.avatar}
                        alt={msg.sender}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-full object-cover object-top shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-[13.5px] truncate">{msg.sender}</span>
                          <span className="text-[11px] text-slate-400 shrink-0">{msg.time}</span>
                        </div>
                        <p className="text-[11.5px] text-[#1D63FF] font-medium">{msg.company}</p>
                        <p className="text-[12px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                          {msg.preview}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="md:col-span-8 flex flex-col justify-between p-5">
                  <div>
                    <div className="pb-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3">
                      <img
                        src={activeConversation.avatar}
                        alt={activeConversation.sender}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-full object-cover object-top"
                      />
                      <div>
                        <div className="font-display font-bold text-[15px]">
                          {activeConversation.sender}
                        </div>
                        <div className="text-[12px] text-slate-500">{activeConversation.company}</div>
                      </div>
                    </div>

                    <div className="py-5 space-y-3 max-h-[340px] overflow-y-auto">
                      {activeConversation.thread.map((msg, i) => (
                        <div
                          key={i}
                          className={`flex ${msg.from === 'me' ? 'justify-end' : 'justify-start'}`}
                        >
                          <div
                            className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-[13.5px] leading-relaxed ${
                              msg.from === 'me'
                                ? 'bg-[#1D63FF] text-white'
                                : 'bg-slate-100 dark:bg-slate-800 text-[#0B1736] dark:text-slate-100'
                            }`}
                          >
                            <p>{msg.text}</p>
                            <span
                              className={`block text-[10px] mt-1 ${
                                msg.from === 'me' ? 'text-blue-100' : 'text-slate-400'
                              }`}
                            >
                              {msg.time}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <form onSubmit={handleSendReply} className="pt-3 border-t border-slate-100 dark:border-slate-800 flex gap-2.5">
                    <input
                      type="text"
                      value={replyDraft}
                      onChange={(e) => setReplyDraft(e.target.value)}
                      placeholder="Écrire une réponse sécurisée..."
                      className="flex-1 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#1D63FF]"
                    />
                    <motion.button
                      type="submit"
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2.5 rounded-xl bg-[#1D63FF] hover:bg-[#1351DF] text-white font-semibold text-[13.5px] inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Envoyer</span>
                    </motion.button>
                  </form>
                </div>
              </motion.div>
            )}

            {/* OTHER TABS CLEAN WORKSPACE VIEW */}
            {activeTab !== 'overview' && activeTab !== 'messages' && (
              <motion.div
                key={`tab-${activeTab}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="font-display font-bold text-[22px] text-[#0B1736] dark:text-white">
                      {mainMenuItems.find((i) => i.id === activeTab)?.label ?? 'Espace créatif'}
                    </h2>
                    <p className="text-[13.5px] text-slate-500 dark:text-slate-400">
                      Cliquez sur un projet pour mettre à jour son avancement ou revenez au tableau de bord.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('overview')}
                    className="px-4 py-2 rounded-xl bg-[#1D63FF] hover:bg-[#1351DF] text-white text-[13.5px] font-semibold cursor-pointer"
                  >
                    Retour au tableau de bord
                  </button>
                </div>

                {activeTab === 'favorites' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {TALENTS.filter((t) => favorites.includes(t.id)).map((t) => (
                      <TiltCard
                        key={t.id}
                        onClick={() => onSelectTalent(t)}
                        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 card-depth cursor-pointer flex items-center gap-4"
                      >
                        <img
                          src={t.avatar}
                          alt={t.name}
                          referrerPolicy="no-referrer"
                          className="w-16 h-16 rounded-xl object-cover object-top shrink-0"
                        />
                        <div>
                          <div className="font-display font-bold text-[16px]">{t.name}</div>
                          <div className="text-[13px] text-[#1D63FF] font-medium">{t.role}</div>
                          <div className="text-[12px] text-slate-500 mt-1">
                            {t.city}, {t.country}
                          </div>
                        </div>
                      </TiltCard>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {projects.map((p) => (
                      <TiltCard
                        key={p.id}
                        onClick={() => advanceProjectProgress(p.id)}
                        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden card-depth cursor-pointer"
                      >
                        <img
                          src={p.image}
                          alt={p.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-36 object-cover"
                        />
                        <div className="p-4">
                          <h3 className="font-display font-bold text-[15px]">{p.title}</h3>
                          <p className="text-[12.5px] text-slate-500 mt-1">
                            {p.client} · {formatFcfa(p.budgetFcfa)}
                          </p>
                          <div className="mt-3 flex items-center gap-2">
                            <div className="flex-1 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                              <div
                                style={{ width: `${p.progress}%` }}
                                className="h-full rounded-full bg-[#1D63FF] transition-all duration-300"
                              />
                            </div>
                            <span className="text-[12px] font-bold tabular-nums">{p.progress}%</span>
                          </div>
                        </div>
                      </TiltCard>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Floating Quick-Chat Button matching screenshot bottom-right */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.1, rotate: -6 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => setActiveTab((t) => (t === 'messages' ? 'overview' : 'messages'))}
        aria-label="Ouvrir la messagerie rapide"
        className="fixed bottom-5 right-5 z-30 w-13 h-13 rounded-full bg-gradient-to-br from-[#2B78FF] to-[#1351DF] text-white shadow-[0_12px_28px_rgba(29,99,255,0.45)] flex items-center justify-center cursor-pointer"
      >
        <MessageSquare className="w-5.5 h-5.5" />
      </motion.button>
    </div>
  );
};
