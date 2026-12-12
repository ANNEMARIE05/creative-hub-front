import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { AppRoute } from '../data/creativhubData';
import { CreativHubLogo } from './CreativHubLogo';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
  onOpenAuth: (mode: 'login' | 'signup', presetRole?: 'creatif' | 'entreprise') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenAuth }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Veuillez saisir une adresse email valide.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="mt-10 pb-20 lg:pb-0">
      {/* Standalone fully rounded Blue-to-Orange CTA Banner with clean spacing above footer */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 22, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-[#135DF5] via-[#1B57DC] via-55% to-[#FF7A00] px-4 sm:px-10 py-6 sm:py-8 flex flex-col lg:flex-row items-center justify-between gap-5 sm:gap-6 shadow-[0_18px_42px_rgba(12,35,98,0.18)]"
        >
          {/* Subtle animated light sheen sweep */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent animate-sheen"
          />

          <div className="relative z-10 flex flex-col sm:flex-row items-center gap-4 sm:gap-7 text-center sm:text-left">
            <CreativHubLogo size="sm" />
            <p className="font-display font-semibold text-white text-[15.5px] sm:text-[19px] leading-snug max-w-md">
              Rejoignez des milliers de créatifs et d&apos;entreprises qui construisent l&apos;avenir de l&apos;Afrique.
            </p>
          </div>

          <div className="relative z-10 w-full sm:w-auto grid grid-cols-1 xs:grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-2.5 sm:gap-3 shrink-0">
            <motion.button
              type="button"
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onOpenAuth('signup', 'creatif')}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#1D63FF] hover:bg-[#1450D6] text-white text-[13.5px] sm:text-[14px] font-semibold border border-white/30 shadow-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Je suis un créatif
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onNavigate('talents')}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-white hover:bg-orange-50 text-[#FF7A00] text-[13.5px] sm:text-[14px] font-semibold shadow-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Trouver un talent
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Main Dark Navy Footer */}
      <div className="bg-[#061128] text-slate-300 border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-11">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-12 gap-8">
            {/* Brand column */}
            <div className="col-span-2 sm:col-span-3 lg:col-span-3 flex flex-col gap-3">
              <CreativHubLogo size="sm" />
              <p className="text-[12.5px] text-slate-400 leading-relaxed">
                L&apos;Afrique crée. Le monde découvre.
              </p>
              <div className="flex items-center gap-2.5 pt-1">
                {[
                  { label: 'Facebook', path: 'M14 2h-3a5 5 0 0 0-5 5v3H3v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3V2z' },
                  { label: 'Instagram', path: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6.5-.2a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z' },
                  { label: 'LinkedIn', path: 'M4 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM2 9h4v12H2V9zm7 0h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.5c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9V21H9V9z' },
                  { label: 'YouTube', path: 'M21.8 8s-.2-1.5-.9-2.2c-.9-.9-1.8-.9-2.3-1C15.4 4.5 12 4.5 12 4.5s-3.4 0-6.6.3c-.5.1-1.4.1-2.3 1C2.4 6.5 2.2 8 2.2 8S2 9.7 2 11.4v1.6c0 1.7.2 3.4.2 3.4s.2 1.5.9 2.2c.9.9 2 .9 2.5 1 1.8.2 6.4.3 6.4.3s3.4 0 6.6-.3c.5-.1 1.4-.1 2.3-1 .7-.7.9-2.2.9-2.2s.2-1.7.2-3.4v-1.6C22 9.7 21.8 8 21.8 8zM10 15V9l5.2 3L10 15z' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href="#top"
                    onClick={(e) => {
                      e.preventDefault();
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    aria-label={social.label}
                    className="w-7 h-7 rounded-full bg-white/10 hover:bg-[#1D63FF] text-white/90 flex items-center justify-center transition-colors"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                      <path d={social.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Plateforme */}
            <div className="lg:col-span-2">
              <h4 className="text-[13px] font-semibold text-white mb-3">Plateforme</h4>
              <ul className="space-y-2 text-[12.5px] text-slate-400">
                <li>
                  <button type="button" onClick={() => onNavigate('talents')} className="hover:text-white transition-colors cursor-pointer">
                    Trouver un talent
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('missions')} className="hover:text-white transition-colors cursor-pointer">
                    Trouver une mission
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('accueil')} className="hover:text-white transition-colors cursor-pointer">
                    Comment ça marche ?
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('tarifs')} className="hover:text-white transition-colors cursor-pointer">
                    Tarifs
                  </button>
                </li>
              </ul>
            </div>

            {/* Ressources */}
            <div className="lg:col-span-2">
              <h4 className="text-[13px] font-semibold text-white mb-3">Ressources</h4>
              <ul className="space-y-2 text-[12.5px] text-slate-400">
                <li>
                  <button type="button" onClick={() => onNavigate('formations')} className="hover:text-white transition-colors cursor-pointer">
                    Formations
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('formations')} className="hover:text-white transition-colors cursor-pointer">
                    Blog créatif
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('formations')} className="hover:text-white transition-colors cursor-pointer">
                    Guides pratiques
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('tarifs')} className="hover:text-white transition-colors cursor-pointer">
                    FAQ
                  </button>
                </li>
              </ul>
            </div>

            {/* Entreprise & Légal */}
            <div className="lg:col-span-2">
              <h4 className="text-[13px] font-semibold text-white mb-3">Entreprise</h4>
              <ul className="space-y-2 text-[12.5px] text-slate-400">
                <li>
                  <button type="button" onClick={() => onNavigate('accueil')} className="hover:text-white transition-colors cursor-pointer">
                    À propos
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('missions')} className="hover:text-white transition-colors cursor-pointer">
                    Carrières
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onOpenAuth('signup', 'entreprise')} className="hover:text-white transition-colors cursor-pointer">
                    Devenir partenaire
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('tarifs')} className="hover:text-white transition-colors cursor-pointer">
                    Conditions &amp; CGV
                  </button>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div className="col-span-2 sm:col-span-3 lg:col-span-3">
              <h4 className="text-[13px] font-semibold text-white mb-2">Newsletter</h4>
              <p className="text-[12.5px] text-slate-400 mb-3">
                Recevez nos conseils et actualités.
              </p>
              {subscribed ? (
                <div className="flex items-center gap-2 text-[13px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 rounded-lg px-3 py-2.5">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Inscription confirmée ! Merci.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-1.5" noValidate>
                  <div className="flex items-stretch">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Votre email"
                      aria-label="Votre adresse email pour la newsletter"
                      className="flex-1 min-w-0 bg-white/10 border border-white/15 rounded-l-lg px-3 py-2 text-[13px] text-white placeholder:text-slate-400 focus:outline-none focus:border-[#1D63FF]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#1D63FF] hover:bg-[#1351DF] text-white text-[13px] font-semibold rounded-r-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      S&apos;abonner
                    </button>
                  </div>
                  {error && <p className="text-[11.5px] text-orange-400">{error}</p>}
                </form>
              )}
            </div>
          </div>

          <div className="mt-9 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-slate-500">
            <span>© 2026 CreativHub Africa. Tous droits réservés.</span>
            <span>Abidjan · Dakar · Douala · Cotonou · Ouagadougou</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
