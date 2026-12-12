import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp, CheckCircle2, Heart } from 'lucide-react';
import {
  AppRoute,
  CountryCode,
  TALENTS,
  TalentProfile,
} from './data/creativhubData';
import { Navbar, DemoUser } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { TalentsPage } from './components/TalentsPage';
import { TalentProfilePage } from './components/TalentProfilePage';
import { MissionsPage } from './components/MissionsPage';
import { FormationsPage } from './components/FormationsPage';
import { TarifsPage } from './components/TarifsPage';
import { AuthPage } from './components/AuthPage';
import { Footer } from './components/Footer';

const FAVORITES_STORAGE_KEY = 'creativhub_favorites_v1';
const APPLIED_STORAGE_KEY = 'creativhub_applied_missions_v1';

export default function App() {
  const [route, setRoute] = useState<AppRoute>('accueil');
  const [previousRoute, setPreviousRoute] = useState<AppRoute>('accueil');
  const [selectedTalent, setSelectedTalent] = useState<TalentProfile>(TALENTS[0]);

  // Shared filter state when navigating from HomePage search / category / country cards
  const [talentQuery, setTalentQuery] = useState('');
  const [talentCategoryId, setTalentCategoryId] = useState('all');
  const [talentCountryCode, setTalentCountryCode] = useState<CountryCode | 'ALL'>('ALL');

  // Persisted UI state in localStorage
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : ['aicha-k'];
    } catch {
      return ['aicha-k'];
    }
  });

  const [appliedMissionIds, setAppliedMissionIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(APPLIED_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  // Auth screen state & active session
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [authRole, setAuthRole] = useState<'creatif' | 'entreprise'>('creatif');
  const [user, setUser] = useState<DemoUser | null>(null);

  // Interactive global toast & scroll-to-top visibility
  const [toast, setToast] = useState<{ id: number; message: string; kind: 'success' | 'heart' } | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = (message: string, kind: 'success' | 'heart' = 'success') => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), message, kind });
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  };

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.remove('dark');
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage quota errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(APPLIED_STORAGE_KEY, JSON.stringify(appliedMissionIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [appliedMissionIds]);

  const navigateTo = (nextRoute: AppRoute) => {
    if (nextRoute !== route) {
      if (route !== 'auth') {
        setPreviousRoute(route);
      }
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleExploreTalents = (filters?: {
    query?: string;
    categoryId?: string;
    countryCode?: CountryCode;
  }) => {
    setTalentQuery(filters?.query ?? '');
    setTalentCategoryId(filters?.categoryId ?? 'all');
    setTalentCountryCode(filters?.countryCode ?? 'ALL');
    navigateTo('talents');
  };

  const handleSelectTalent = (talent: TalentProfile) => {
    setSelectedTalent(talent);
    setPreviousRoute(route === 'profil' ? 'talents' : route);
    setRoute('profil');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleFavorite = (id: string) => {
    const talent = TALENTS.find((t) => t.id === id);
    const exists = favorites.includes(id);
    setFavorites((prev) =>
      exists ? prev.filter((item) => item !== id) : [...prev, id]
    );
    if (talent) {
      showToast(
        exists
          ? `${talent.name} retiré des favoris`
          : `${talent.name} ajouté aux favoris`,
        'heart'
      );
    }
  };

  const handleApplyMission = (missionId: string) => {
    setAppliedMissionIds((prev) =>
      prev.includes(missionId) ? prev : [...prev, missionId]
    );
    showToast('Candidature envoyée avec succès !', 'success');
  };

  const handleOpenAuth = (
    mode: 'login' | 'signup',
    presetRole: 'creatif' | 'entreprise' = 'creatif'
  ) => {
    setAuthMode(mode);
    setAuthRole(presetRole);
    if (route !== 'auth') {
      setPreviousRoute(route);
    }
    setRoute('auth');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAuthSuccess = (demoUser: DemoUser) => {
    setUser(demoUser);
    const returnTarget: AppRoute =
      previousRoute === 'auth' || previousRoute === 'dashboard'
        ? 'accueil'
        : previousRoute;
    setRoute(returnTarget);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(`Bienvenue, ${demoUser.name} !`, 'success');
  };

  const handleLogout = () => {
    setUser(null);
    setRoute('accueil');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast('Vous êtes déconnecté.', 'success');
  };

  // Dedicated full-screen Connexion / Inscription page
  if (route === 'auth') {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key="auth-screen"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          <AuthPage
            initialMode={authMode}
            initialRole={authRole}
            onBack={() =>
              navigateTo(
                previousRoute === 'auth' || previousRoute === 'dashboard'
                  ? 'accueil'
                  : previousRoute
              )
            }
            onSuccess={handleAuthSuccess}
          />
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FC] text-[#0B1736]">
      <Navbar
        activeRoute={route}
        onNavigate={(next) => {
          if (next === 'talents') {
            handleExploreTalents();
          } else {
            navigateTo(next);
          }
        }}
        onOpenAuth={handleOpenAuth}
        user={user}
        onLogout={handleLogout}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={route === 'profil' ? `profil-${selectedTalent.id}` : route}
            initial={{ opacity: 0, y: 14, scale: 0.992 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.992 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            {route === 'accueil' && (
              <HomePage
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                onSelectTalent={handleSelectTalent}
                onExploreTalents={handleExploreTalents}
                onOpenAuth={handleOpenAuth}
              />
            )}

            {route === 'talents' && (
              <TalentsPage
                initialQuery={talentQuery}
                initialCategoryId={talentCategoryId}
                initialCountryCode={talentCountryCode}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                onSelectTalent={handleSelectTalent}
              />
            )}

            {route === 'profil' && (
              <TalentProfilePage
                talent={selectedTalent}
                isFavorite={favorites.includes(selectedTalent.id)}
                onToggleFavorite={handleToggleFavorite}
                onBack={() =>
                  navigateTo(previousRoute === 'profil' ? 'talents' : previousRoute)
                }
              />
            )}

            {route === 'missions' && (
              <MissionsPage
                appliedMissionIds={appliedMissionIds}
                onApplyMission={handleApplyMission}
              />
            )}

            {route === 'formations' && <FormationsPage />}

            {route === 'tarifs' && (
              <TarifsPage
                onSelectPlan={(presetRole) => handleOpenAuth('signup', presetRole)}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer
        onNavigate={(next) => {
          if (next === 'talents') {
            handleExploreTalents();
          } else {
            navigateTo(next);
          }
        }}
        onOpenAuth={handleOpenAuth}
      />

      {/* Floating Scroll-to-Top Button (positioned above mobile bottom nav) */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.75, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.75, y: 12 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Revenir en haut de la page"
            className="fixed bottom-20 right-4 lg:bottom-6 lg:right-6 z-30 w-11 h-11 rounded-full bg-[#051029]/90 hover:bg-[#1D63FF] text-white border border-white/15 shadow-[0_10px_26px_rgba(5,16,41,0.32)] backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Animated Global Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-20 left-1/2 -translate-x-1/2 lg:bottom-6 z-50 max-w-[90vw] px-4 py-2.5 rounded-full bg-[#051029]/95 text-white border border-white/15 shadow-[0_14px_34px_rgba(5,16,41,0.35)] backdrop-blur-md flex items-center gap-2.5 text-[13px] font-medium whitespace-nowrap"
          >
            {toast.kind === 'heart' ? (
              <Heart className="w-4 h-4 text-rose-400 fill-rose-400 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            )}
            <span className="truncate">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
