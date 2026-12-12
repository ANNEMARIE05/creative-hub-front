import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import {
  Home,
  Users,
  Briefcase,
  GraduationCap,
  CreditCard,
  LogOut,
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
  const effectiveTab: AppRoute = activeRoute === 'profil' ? 'talents' : activeRoute;
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#051029]/95 backdrop-blur-md border-b border-white/10">
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#1D63FF] via-[#5BA0FF] to-[#FF7A00] pointer-events-none"
        />
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between gap-6">
          {/* Zone 1: Brand Logo */}
          <button
            type="button"
            onClick={() => onNavigate('accueil')}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00] rounded-lg cursor-pointer shrink-0"
            aria-label="CreativHub Africa - Retour à l'accueil"
          >
            <CreativHubLogo size="md" />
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

          {/* Zone 3: Auth Actions */}
          <div className="flex items-center gap-3 shrink-0">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex flex-col text-right leading-tight">
                  <span className="text-[13px] font-semibold text-white whitespace-nowrap">
                    {user.name}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    {user.role === 'creatif' ? 'Créatif' : 'Entreprise'}
                  </span>
                </div>
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#FF7A00] to-[#1D63FF] text-white font-display font-bold text-sm flex items-center justify-center shrink-0 shadow-sm">
                  {user.name.slice(0, 1).toUpperCase()}
                </div>
                <button
                  type="button"
                  onClick={onLogout}
                  title="Se déconnecter"
                  aria-label="Se déconnecter"
                  className="p-2 text-slate-300 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => onOpenAuth('login')}
                  className="text-[14px] font-medium text-slate-200 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer px-2 py-2"
                >
                  Connexion
                </button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onOpenAuth('signup')}
                  className="px-5 py-2.5 text-[14px] font-semibold text-white bg-[#1D63FF] hover:bg-[#1351DF] rounded-lg shadow-[0_6px_20px_rgba(29,99,255,0.35)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  S&apos;inscrire
                </motion.button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Mobile / Touch Native-Feel Bottom Tab Bar (React Native Tab Navigator equivalent) */}
      <nav
        aria-label="Navigation mobile"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#051029]/95 backdrop-blur-lg border-t border-white/10 px-2 pb-[max(env(safe-area-inset-bottom),6px)] pt-1.5"
      >
        <div className="grid grid-cols-5 max-w-md mx-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = effectiveTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="relative flex flex-col items-center justify-center py-1.5 gap-0.5 cursor-pointer"
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-tab-indicator"
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                    className="absolute top-0 w-7 h-[2.5px] rounded-full bg-[#FF7A00]"
                  />
                )}
                <Icon
                  className={`w-5 h-5 transition-colors ${
                    isActive ? 'text-[#FF7A00]' : 'text-slate-400'
                  }`}
                />
                <span
                  className={`text-[10.5px] font-medium whitespace-nowrap transition-colors ${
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
