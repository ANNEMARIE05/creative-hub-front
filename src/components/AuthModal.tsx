import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, ArrowRight, User, Building2 } from 'lucide-react';
import { CreativHubLogo } from './CreativHubLogo';
import { DemoUser } from './Navbar';

interface AuthModalProps {
  isOpen: boolean;
  initialMode: 'login' | 'signup';
  initialRole?: 'creatif' | 'entreprise';
  onClose: () => void;
  onSuccess: (user: DemoUser) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode,
  initialRole = 'creatif',
  onClose,
  onSuccess,
}) => {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [role, setRole] = useState<'creatif' | 'entreprise'>(initialRole);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  React.useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setRole(initialRole);
      setError('');
    }
  }, [isOpen, initialMode, initialRole]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Veuillez saisir une adresse email valide.');
      return;
    }
    if (password.length < 4) {
      setError('Votre mot de passe doit contenir au moins 4 caractères.');
      return;
    }
    if (mode === 'signup' && name.trim().length < 2) {
      setError('Veuillez indiquer votre nom complet ou nom d’entreprise.');
      return;
    }

    const displayName =
      mode === 'signup'
        ? name.trim()
        : email.split('@')[0].replace(/^\w/, (c) => c.toUpperCase());

    onSuccess({
      name: displayName,
      email: email.trim(),
      role,
    });
    setName('');
    setEmail('');
    setPassword('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#051029]/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            role="dialog"
            aria-modal="true"
            aria-label={mode === 'login' ? 'Connexion' : 'Inscription'}
            className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200"
          >
            {/* Navy Header */}
            <div className="bg-[#051029] px-6 py-5 flex items-center justify-between">
              <CreativHubLogo size="sm" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer"
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              {/* Segmented mode switch */}
              <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl mb-5">
                <button
                  type="button"
                  onClick={() => setMode('signup')}
                  className={`py-2 text-[13.5px] font-semibold rounded-lg transition-colors cursor-pointer ${
                    mode === 'signup'
                      ? 'bg-white text-[#0B1736] shadow-sm'
                      : 'text-slate-600 hover:text-[#0B1736]'
                  }`}
                >
                  Créer un compte
                </button>
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className={`py-2 text-[13.5px] font-semibold rounded-lg transition-colors cursor-pointer ${
                    mode === 'login'
                      ? 'bg-white text-[#0B1736] shadow-sm'
                      : 'text-slate-600 hover:text-[#0B1736]'
                  }`}
                >
                  Connexion
                </button>
              </div>

              {mode === 'signup' && (
                <div className="grid grid-cols-2 gap-3 mb-5">
                  <button
                    type="button"
                    onClick={() => setRole('creatif')}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-[13px] font-semibold transition-all cursor-pointer ${
                      role === 'creatif'
                        ? 'border-[#FF7A00] bg-[#FFF5EB] text-[#C85A00]'
                        : 'border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    <User className="w-4 h-4" />
                    Je suis créatif
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('entreprise')}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-[13px] font-semibold transition-all cursor-pointer ${
                      role === 'entreprise'
                        ? 'border-[#1D63FF] bg-[#EEF4FF] text-[#1450D6]'
                        : 'border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    <Building2 className="w-4 h-4" />
                    Entreprise
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === 'signup' && (
                  <div>
                    <label className="block text-[13px] font-medium text-slate-700 mb-1">
                      {role === 'entreprise' ? 'Nom de votre entreprise' : 'Nom complet'}
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={role === 'entreprise' ? 'Ex: Lagune Tech' : 'Ex: Aminata Diallo'}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-[14px] text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1D63FF]/30 focus:border-[#1D63FF]"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-[13px] font-medium text-slate-700 mb-1">
                    Adresse email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nom@exemple.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-[14px] text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1D63FF]/30 focus:border-[#1D63FF]"
                  />
                </div>

                <div>
                  <label className="block text-[13px] font-medium text-slate-700 mb-1">
                    Mot de passe
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-[14px] text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1D63FF]/30 focus:border-[#1D63FF]"
                  />
                </div>

                {error && (
                  <p className="text-[12.5px] text-red-600 font-medium">{error}</p>
                )}

                <button
                  type="submit"
                  className={`w-full py-3 px-4 rounded-xl text-white font-semibold text-[14.5px] flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                    mode === 'signup' && role === 'creatif'
                      ? 'bg-[#FF7A00] hover:bg-[#E86B00]'
                      : 'bg-[#1D63FF] hover:bg-[#1351DF]'
                  }`}
                >
                  <span>
                    {mode === 'login' ? 'Accéder à mon tableau de bord' : 'Créer mon compte & ouvrir le dashboard'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="relative py-1">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-200" />
                  </div>
                  <div className="relative flex justify-center text-[11.5px]">
                    <span className="bg-white px-2.5 text-slate-400">ou accès rapide</span>
                  </div>
                </div>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    onSuccess({
                      name: 'Dene Abdoul Gaffar',
                      email: 'dene.gaffar@creativhub.africa',
                      role: 'creatif',
                    });
                    onClose();
                  }}
                  className="w-full py-2.5 px-4 rounded-xl border border-slate-200 hover:border-[#1D63FF] bg-slate-50 hover:bg-[#EEF4FF] text-[#0B1736] text-[13.5px] font-semibold transition-colors cursor-pointer"
                >
                  Connexion démo : Dene Abdoul Gaffar
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
