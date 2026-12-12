import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import {
  Home,
  Users,
  Briefcase,
  GraduationCap,
  CreditCard,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { AppRoute } from '../data/creativhubData';
import { CreativHubLogo } from './CreativHubLogo';

export interface DemoUser {
  name: string;
  role: 'creatif' | 'entreprise';
  email: string;
}

interface NavbarProps {
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onOpenAuth: (mode: 'login' | 'signup', presetRole?: 'creatif' | 'entreprise') => void;
  user: DemoUser | null;
  onLogout: () => void;
}

const NAV_ITEMS: { id: AppRoute; label: string; shortLabel: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'accueil', label: 'Accueil', shortLabel: 'Accueil', icon: Home },
  { id: 'talents', label: 'Trouver un talent', shortLabel: 'Talents', icon: Users },
  { id: 'missions', label: 'Trouver une mission', shortLabel: 'Missions', icon: Briefcase },
  { id: 'formations', label: 'Formations', shortLabel: 'Cours', icon: GraduationCap },
  { id: 'tarifs', label: 'Tarifs', shortLabel: 'Tarifs', icon: CreditCard },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeRoute,
  onNavigate,
  onOpenAuth,
  user,
  onLogout,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const effectiveTab: AppRoute = activeRoute === 'profil' ? 'talents' : activeRoute;
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [activeRoute]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  const handleMobileNavigate = (route: AppRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  const handleMobileAuth = (mode: 'login' | 'signup') => {
    setMobileMenuOpen(false);
    onOpenAuth(mode);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#051029]/95 backdrop-blur-md border-b border-white/10">
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#1D63FF] via-[#5BA0FF] to-[#FF7A00] pointer-events-none"
        />
        <div className="max-w-[1200px] mx-auto px-3 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
          {/* Zone 1: Brand Logo */}
          <button
            type="button"
            onClick={() => handleMobileNavigate('accueil')}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00] rounded-lg cursor-pointer shrink-0 min-w-0"
            aria-label="CreativHub Africa - Retour à l'accueil"
          >
            <CreativHubLogo size="responsive" />
          </button>

          {/* Zone 2: Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Navigation principale">
            {NAV_ITEMS.map((item) => {
              const isActive = effectiveTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`relative py-2 text-[14px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00] rounded ${
                    isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute left-0 right-0 -bottom-[2px] h-[2.5px] bg-[#FF7A00] rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Auth Actions + Mobile Menu Button */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {user ? (
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="hidden sm:flex flex-col text-right leading-tight">
                  <span className="text-[13px] font-semibold text-white whitespace-nowrap">
                    {user.name}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    {user.role === 'creatif' ? 'Créatif' : 'Entreprise'}
                  </span>
                </div>
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-[#FF7A00] to-[#1D63FF] text-white font-display font-bold text-xs sm:text-sm flex items-center justify-center shrink-0 shadow-sm">
                  {user.name.slice(0, 1).toUpperCase()}
                </div>
                <button
                  type="button"
                  onClick={onLogout}
                  title="Se déconnecter"
                  aria-label="Se déconnecter"
                  className="hidden sm:inline-flex p-2 text-slate-300 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => handleMobileAuth('login')}
                  className="hidden sm:inline-flex text-[14px] font-medium text-slate-200 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer px-2 py-2"
                >
                  Connexion
                </button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleMobileAuth('signup')}
                  className="px-3 py-2 text-[12.5px] sm:px-5 sm:py-2.5 sm:text-[14px] font-semibold text-white bg-[#1D63FF] hover:bg-[#1351DF] rounded-lg shadow-[0_6px_20px_rgba(29,99,255,0.35)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  S&apos;inscrire
                </motion.button>
              </>
            )}

            {/* Hamburger Toggle for Mobile / Tablet */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => setMobileMenuOpen(false)}
                aria-hidden="true"
                className="lg:hidden fixed inset-0 top-16 sm:top-[72px] bg-[#051029]/60 backdrop-blur-xs z-30"
              />
              <motion.div
                id="mobile-nav-drawer"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="lg:hidden absolute left-0 right-0 top-full z-40 bg-[#051029] border-b border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
              >
                <div className="max-w-[1200px] mx-auto px-4 py-4 space-y-3">
                  <nav aria-label="Menu mobile" className="flex flex-col gap-1">
                    {NAV_ITEMS.map((item) => {
                      const Icon = item.icon;
                      const isActive = effectiveTab === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleMobileNavigate(item.id)}
                          className={`flex items-center gap-3 w-full px-3.5 py-2.5 rounded-xl text-[14px] font-medium transition-colors cursor-pointer text-left ${
                            isActive
                              ? 'bg-white/10 text-white'
                              : 'text-slate-300 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          <Icon
                            className={`w-4 h-4 shrink-0 ${
                              isActive ? 'text-[#FF7A00]' : 'text-slate-400'
                            }`}
                          />
                          <span>{item.label}</span>
                          {isActive && (
                            <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#FF7A00]" />
                          )}
                        </button>
                      );
                    })}
                  </nav>

                  <div className="pt-3 border-t border-white/10">
                    {user ? (
                      <div className="flex items-center justify-between gap-3 px-2 py-1">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#FF7A00] to-[#1D63FF] text-white font-display font-bold text-sm flex items-center justify-center shrink-0">
                            {user.name.slice(0, 1).toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <p className="text-[13.5px] font-semibold text-white truncate">
                              {user.name}
                            </p>
                            <p className="text-[11.5px] text-slate-400 truncate">
                              {user.role === 'creatif' ? 'Créatif' : 'Entreprise'}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setMobileMenuOpen(false);
                            onLogout();
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[13px] font-medium text-slate-200 hover:text-white bg-white/10 hover:bg-white/15 transition-colors cursor-pointer shrink-0"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Déconnexion</span>
                        </button>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => handleMobileAuth('login')}
                          className="w-full py-2.5 px-4 rounded-xl text-[14px] font-medium text-white bg-white/10 hover:bg-white/15 border border-white/10 transition-colors cursor-pointer"
                        >
                          Connexion
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMobileAuth('signup')}
                          className="w-full py-2.5 px-4 rounded-xl text-[14px] font-semibold text-white bg-[#1D63FF] hover:bg-[#1351DF] shadow-[0_6px_20px_rgba(29,99,255,0.3)] transition-colors cursor-pointer"
                        >
                          S&apos;inscrire
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile / Touch Native-Feel Bottom Tab Bar */}
      <nav
        aria-label="Navigation mobile"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#051029]/95 backdrop-blur-lg border-t border-white/10 px-1.5 sm:px-2 pb-[max(env(safe-area-inset-bottom),6px)] pt-1.5"
      >
        <div className="grid grid-cols-5 max-w-md mx-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = effectiveTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleMobileNavigate(item.id)}
                className="relative flex flex-col items-center justify-center py-1.5 px-0.5 gap-0.5 cursor-pointer min-w-0"
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-tab-indicator"
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                    className="absolute top-0 w-7 h-[2.5px] rounded-full bg-[#FF7A00]"
                  />
                )}
                <Icon
                  className={`w-5 h-5 transition-colors shrink-0 ${
                    isActive ? 'text-[#FF7A00]' : 'text-slate-400'
                  }`}
                />
                <span
                  className={`text-[10px] sm:text-[10.5px] font-medium truncate max-w-full transition-colors ${
                    isActive ? 'text-white' : 'text-slate-400'
                  }`}
                >
                  {item.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
