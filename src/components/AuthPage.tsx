import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Palette,
  ShieldCheck,
  Star,
  User,
} from 'lucide-react';
import { CATEGORIES, COUNTRIES, TALENTS } from '../data/creativhubData';
import { CreativHubLogo } from './CreativHubLogo';
import { TiltCard } from './TiltCard';
import { DemoUser } from './Navbar';

interface AuthPageProps {
  initialMode: 'login' | 'signup';
  initialRole?: 'creatif' | 'entreprise';
  onBack: () => void;
  onSuccess: (user: DemoUser) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({
  initialMode,
  initialRole = 'creatif',
  onBack,
  onSuccess,
}) => {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [role, setRole] = useState<'creatif' | 'entreprise'>(initialRole);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [country, setCountry] = useState("Côte d'Ivoire");
  const [specialty, setSpecialty] = useState('Graphiste');
  const [rememberMe, setRememberMe] = useState(true);
  const [acceptedTerms, setAcceptedTerms] = useState(true);
  const [error, setError] = useState('');
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotSent, setForgotSent] = useState(false);
  const [successUser, setSuccessUser] = useState<DemoUser | null>(null);

  React.useEffect(() => {
    setMode(initialMode);
    setRole(initialRole);
    setError('');
    setForgotOpen(false);
    setForgotSent(false);
  }, [initialMode, initialRole]);

  const featuredTalent = useMemo(
    () => (role === 'entreprise' ? TALENTS[1] : TALENTS[0]),
    [role]
  );

  const passwordStrength = useMemo(() => {
    if (!password) return { score: 0, label: '', color: 'bg-slate-200' };
    let score = 1;
    if (password.length >= 6) score += 1;
    if (password.length >= 8 && /[A-Z0-9]/.test(password)) score += 1;
    if (password.length >= 10 && /[^a-zA-Z0-9]/.test(password)) score += 1;

    if (score <= 1) return { score: 1, label: 'Faible', color: 'bg-rose-500' };
    if (score === 2) return { score: 2, label: 'Moyen', color: 'bg-amber-500' };
    if (score === 3) return { score: 3, label: 'Bon', color: 'bg-[#1D63FF]' };
    return { score: 4, label: 'Très fort', color: 'bg-emerald-500' };
  }, [password]);

  const completeAuth = (demoUser: DemoUser) => {
    setSuccessUser(demoUser);
    window.setTimeout(() => {
      onSuccess(demoUser);
    }, 950);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Veuillez saisir une adresse email valide.');
      return;
    }

    if (password.length < 4) {
      setError('Votre mot de passe doit contenir au moins 4 caractères.');
      return;
    }

    if (mode === 'signup') {
      if (name.trim().length < 2) {
        setError(
          role === 'entreprise'
            ? "Veuillez indiquer le nom de votre entreprise."
            : 'Veuillez indiquer votre nom complet.'
        );
        return;
      }
      if (!acceptedTerms) {
        setError("Veuillez accepter les conditions d'utilisation pour continuer.");
        return;
      }
    }

    const displayName =
      mode === 'signup'
        ? name.trim()
        : email
            .split('@')[0]
            .replace(/[._-]/g, ' ')
            .replace(/\b\w/g, (c) => c.toUpperCase());

    completeAuth({
      name: displayName,
      email: email.trim(),
      role,
    });
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Saisissez votre email pour recevoir le lien de réinitialisation.');
      return;
    }
    setError('');
    setForgotSent(true);
  };

  return (
    <div className="min-h-screen bg-[#F6F8FC] grid grid-cols-1 lg:grid-cols-12">
      {/* ================================================================= */}
      {/* LEFT BRAND EDITORIAL PANEL (Deep Midnight Navy + Living Motion)   */}
      {/* ================================================================= */}
      <aside className="relative lg:col-span-5 xl:col-span-5 bg-[#051029] text-white p-4 sm:p-10 xl:p-12 flex flex-col justify-between overflow-hidden">
        {/* Ambient animated gradients & orbital rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#1D63FF]/25 blur-3xl animate-float-slow"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#FF7A00]/20 blur-3xl animate-float-delayed"
        />
        <svg
          viewBox="0 0 420 420"
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 top-1/2 -translate-y-1/2 w-[380px] h-[380px] opacity-25 animate-orbit-slow"
          fill="none"
        >
          <circle cx="210" cy="210" r="175" stroke="#60A5FA" strokeWidth="1" strokeDasharray="6 10" />
          <circle cx="385" cy="210" r="5" fill="#FF7A00" />
          <circle cx="96" cy="76" r="4" fill="#3B82F6" />
        </svg>

        {/* Top bar */}
        <div className="relative z-10 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00] rounded-lg"
          >
            <CreativHubLogo size="responsive" />
          </button>

          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Accueil</span>
          </button>
        </div>

        {/* Dynamic Value Proposition */}
        <div className="relative z-10 my-10 lg:my-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${mode}-${role}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 className="font-display font-extrabold text-[clamp(1.9rem,3vw,2.7rem)] leading-[1.12] tracking-tight text-white [text-wrap:balance]">
                {mode === 'login' ? (
                  <>
                    Ravi de vous revoir sur{' '}
                    <span className="text-[#FF7A00]">CreativHub Africa</span>.
                  </>
                ) : role === 'entreprise' ? (
                  <>
                    Recrutez les meilleurs{' '}
                    <span className="text-[#FF7A00]">créatifs d&apos;Afrique</span>{' '}
                    en 48h.
                  </>
                ) : (
                  <>
                    Transformez votre talent en{' '}
                    <span className="text-[#FF7A00]">opportunités durables</span>.
                  </>
                )}
              </h1>

              <p className="mt-4 text-[15px] text-slate-300 leading-relaxed max-w-md">
                {mode === 'login'
                  ? 'Retrouvez vos favoris, vos propositions en cours et vos échanges avec les meilleurs professionnels créatifs du continent.'
                  : role === 'entreprise'
                    ? 'Publiez vos besoins, comparez des portfolios vérifiés et réglez vos missions en toute sécurité.'
                    : 'Présentez votre portfolio à plus de 4 500 entreprises africaines et recevez des missions rémunérées en FCFA.'}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* 3D Tilt Testimonial Card */}
          <div className="mt-8 hidden sm:block">
            <TiltCard
              maxTilt={5}
              glareColor="rgba(255,255,255,0.12)"
              className="rounded-2xl bg-white/8 backdrop-blur-md border border-white/15 p-5 shadow-[0_20px_44px_rgba(0,0,0,0.3)]"
            >
              <div className="flex items-center gap-1 text-amber-400 mb-3">
                {[0, 1, 2, 3, 4].map((n) => (
                  <Star key={n} className="w-3.5 h-3.5 fill-amber-400" />
                ))}
              </div>
              <p className="text-[13.5px] text-slate-200 leading-relaxed">
                {role === 'entreprise'
                  ? '« Grâce à CreativHub Africa, nous avons trouvé un développeur et une graphiste senior en moins de 48 heures pour notre lancement à Dakar. »'
                  : '« En 6 mois sur CreativHub Africa, j’ai multiplié mes clients réguliers à Abidjan et Dakar tout en sécurisant 100% de mes paiements. »'}
              </p>
              <div className="mt-4 flex items-center gap-3">
                <img
                  src={featuredTalent.avatar}
                  alt={featuredTalent.name}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover object-top ring-2 ring-[#FF7A00]/70"
                />
                <div className="leading-tight">
                  <div className="text-[13.5px] font-bold text-white flex items-center gap-1.5">
                    <span>{featuredTalent.name}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#5BA0FF]" />
                  </div>
                  <div className="text-[12px] text-slate-400">
                    {featuredTalent.role} · {featuredTalent.city}
                  </div>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>

        {/* Bottom Trust Strip */}
        <div className="relative z-10 pt-5 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-[12.5px] text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#5BA0FF]" />
            Profils vérifiés
          </span>
          <span>+10 000 créatifs</span>
          <span>Paiements Wave · OM · Carte</span>
        </div>
      </aside>

      {/* ================================================================= */}
      {/* RIGHT ELEVATED FORM PANEL                                         */}
      {/* ================================================================= */}
      <main className="lg:col-span-7 xl:col-span-7 flex items-center justify-center p-5 sm:p-10 xl:p-14">
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 280, damping: 26 }}
          className="w-full max-w-[540px] bg-white rounded-3xl border border-slate-200/85 p-6 sm:p-9 card-depth"
        >
          {successUser ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-12 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-5"
              >
                <Check className="w-8 h-8 stroke-[3]" />
              </motion.div>
              <h2 className="font-display font-bold text-[24px] text-[#0B1736]">
                Bienvenue, {successUser.name} !
              </h2>
              <p className="mt-2 text-[14.5px] text-slate-500">
                Votre espace CreativHub Africa est prêt. Retour vers la plateforme…
              </p>
            </motion.div>
          ) : forgotOpen ? (
            <motion.div
              key="forgot-panel"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
            >
              <button
                type="button"
                onClick={() => {
                  setForgotOpen(false);
                  setForgotSent(false);
                  setError('');
                }}
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-slate-500 hover:text-[#0B1736] mb-5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Retour à la connexion</span>
              </button>

              <h2 className="font-display font-bold text-[24px] text-[#0B1736]">
                Mot de passe oublié ?
              </h2>
              <p className="mt-1.5 text-[14px] text-slate-500">
                Indiquez votre adresse email pour recevoir un lien de réinitialisation sécurisé.
              </p>

              {forgotSent ? (
                <div className="mt-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-[14px] flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Email envoyé avec succès !</p>
                    <p className="mt-0.5 text-[13px] text-emerald-700">
                      Vérifiez votre boîte de réception ({email}) pour créer un nouveau mot de passe.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleForgotSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-[13px] font-semibold text-slate-700 mb-1.5">
                      Adresse email
                    </label>
                    <div className="relative">
                      <Mail className="w-4.5 h-4.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nom@exemple.com"
                        className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 text-[14.5px] focus:outline-none focus:ring-2 focus:ring-[#1D63FF]/30 focus:border-[#1D63FF]"
                      />
                    </div>
                  </div>
                  {error && <p className="text-[13px] text-rose-600 font-medium">{error}</p>}
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3.5 rounded-xl bg-[#1D63FF] hover:bg-[#1351DF] text-white font-semibold text-[15px] shadow-[0_10px_24px_rgba(29,99,255,0.28)] cursor-pointer"
                  >
                    Envoyer le lien de réinitialisation
                  </motion.button>
                </form>
              )}
            </motion.div>
          ) : (
            <>
              {/* Animated Segmented Mode Switch */}
              <div className="relative grid grid-cols-2 p-1.5 bg-slate-100 rounded-2xl mb-7">
                {(['login', 'signup'] as const).map((tab) => {
                  const isActive = mode === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => {
                        setMode(tab);
                        setError('');
                      }}
                      className={`relative z-10 py-2.5 text-[14px] font-semibold rounded-xl transition-colors cursor-pointer ${
                        isActive ? 'text-[#0B1736]' : 'text-slate-500 hover:text-[#0B1736]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="auth-page-mode-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 bg-white rounded-xl shadow-sm -z-10"
                        />
                      )}
                      {tab === 'login' ? 'Connexion' : 'Créer un compte'}
                    </button>
                  );
                })}
              </div>

              <div className="mb-6">
                <h2 className="font-display font-bold text-[24px] text-[#0B1736] tracking-tight">
                  {mode === 'login' ? 'Connectez-vous à votre compte' : 'Rejoignez CreativHub Africa'}
                </h2>
                <p className="mt-1 text-[14px] text-slate-500">
                  {mode === 'login'
                    ? 'Accédez à vos talents favoris, missions et messages.'
                    : 'Créez votre profil gratuitement en moins de 2 minutes.'}
                </p>
              </div>

              {/* Animated Role Selector for Signup */}
              <AnimatePresence initial={false}>
                {mode === 'signup' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.24 }}
                    className="overflow-hidden mb-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-0.5">
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setRole('creatif')}
                        className={`relative p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                          role === 'creatif'
                            ? 'border-[#FF7A00] bg-[#FFF7EF] shadow-sm'
                            : 'border-slate-200 hover:border-slate-300 bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span
                            className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                              role === 'creatif'
                                ? 'bg-[#FF7A00] text-white'
                                : 'bg-slate-100 text-slate-500'
                            }`}
                          >
                            <Palette className="w-4.5 h-4.5" />
                          </span>
                          {role === 'creatif' && (
                            <span className="w-5 h-5 rounded-full bg-[#FF7A00] text-white flex items-center justify-center">
                              <Check className="w-3 h-3 stroke-[3]" />
                            </span>
                          )}
                        </div>
                        <div className="font-display font-bold text-[14.5px] text-[#0B1736]">
                          Je suis un créatif
                        </div>
                        <p className="text-[12px] text-slate-500 mt-0.5">
                          Proposez vos services et trouvez des clients.
                        </p>
                      </motion.button>

                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setRole('entreprise')}
                        className={`relative p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                          role === 'entreprise'
                            ? 'border-[#1D63FF] bg-[#F0F6FF] shadow-sm'
                            : 'border-slate-200 hover:border-slate-300 bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span
                            className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                              role === 'entreprise'
                                ? 'bg-[#1D63FF] text-white'
                                : 'bg-slate-100 text-slate-500'
                            }`}
                          >
                            <Building2 className="w-4.5 h-4.5" />
                          </span>
                          {role === 'entreprise' && (
                            <span className="w-5 h-5 rounded-full bg-[#1D63FF] text-white flex items-center justify-center">
                              <Check className="w-3 h-3 stroke-[3]" />
                            </span>
                          )}
                        </div>
                        <div className="font-display font-bold text-[14.5px] text-[#0B1736]">
                          Je suis une entreprise
                        </div>
                        <p className="text-[12px] text-slate-500 mt-0.5">
                          Recrutez des talents vérifiés rapidement.
                        </p>
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Main Auth Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === 'signup' && (
                  <>
                    <div>
                      <label className="block text-[13px] font-semibold text-slate-700 mb-1.5">
                        {role === 'entreprise' ? "Nom de l'entreprise" : 'Nom complet'}
                      </label>
                      <div className="relative">
                        {role === 'entreprise' ? (
                          <Building2 className="w-4.5 h-4.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        ) : (
                          <User className="w-4.5 h-4.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        )}
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={
                            role === 'entreprise' ? 'Ex: Lagune Tech Abidjan' : 'Ex: Dene Abdoul Gaffar'
                          }
                          className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 text-[14.5px] text-[#0B1736] focus:outline-none focus:ring-2 focus:ring-[#1D63FF]/30 focus:border-[#1D63FF] transition-shadow"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-[13px] font-semibold text-slate-700 mb-1.5">
                          Pays
                        </label>
                        <select
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          className="w-full px-3.5 py-3 rounded-xl border border-slate-200 text-[14px] text-[#0B1736] bg-white focus:outline-none focus:ring-2 focus:ring-[#1D63FF]/30 focus:border-[#1D63FF]"
                        >
                          {COUNTRIES.map((c) => (
                            <option key={c.code} value={c.name}>
                              {c.name}
                            </option>
                          ))}
                          <option value="Togo">Togo</option>
                          <option value="Maroc">Maroc</option>
                        </select>
                      </div>

                      {role === 'creatif' && (
                        <div>
                          <label className="block text-[13px] font-semibold text-slate-700 mb-1.5">
                            Métier principal
                          </label>
                          <select
                            value={specialty}
                            onChange={(e) => setSpecialty(e.target.value)}
                            className="w-full px-3.5 py-3 rounded-xl border border-slate-200 text-[14px] text-[#0B1736] bg-white focus:outline-none focus:ring-2 focus:ring-[#FF7A00]/30 focus:border-[#FF7A00]"
                          >
                            {CATEGORIES.map((cat) => (
                              <option key={cat.id} value={cat.title}>
                                {cat.title}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-[13px] font-semibold text-slate-700 mb-1.5">
                    Adresse email
                  </label>
                  <div className="relative">
                    <Mail className="w-4.5 h-4.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nom@exemple.com"
                      className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 text-[14.5px] text-[#0B1736] focus:outline-none focus:ring-2 focus:ring-[#1D63FF]/30 focus:border-[#1D63FF] transition-shadow"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-[13px] font-semibold text-slate-700">
                      Mot de passe
                    </label>
                    {mode === 'login' && (
                      <button
                        type="button"
                        onClick={() => {
                          setForgotOpen(true);
                          setError('');
                        }}
                        className="text-[12.5px] font-semibold text-[#1D63FF] hover:underline cursor-pointer"
                      >
                        Mot de passe oublié ?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="w-4.5 h-4.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-11 pr-11 py-3 rounded-xl border border-slate-200 text-[14.5px] text-[#0B1736] focus:outline-none focus:ring-2 focus:ring-[#1D63FF]/30 focus:border-[#1D63FF] transition-shadow"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                    </button>
                  </div>

                  {/* Animated Password Strength Meter on Signup */}
                  {mode === 'signup' && password.length > 0 && (
                    <div className="mt-2">
                      <div className="grid grid-cols-4 gap-1.5">
                        {[1, 2, 3, 4].map((lvl) => (
                          <div
                            key={lvl}
                            className={`h-1.5 rounded-full transition-colors duration-300 ${
                              passwordStrength.score >= lvl
                                ? passwordStrength.color
                                : 'bg-slate-200'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="mt-1 text-[11.5px] text-slate-500">
                        Sécurité : <span className="font-semibold text-slate-700">{passwordStrength.label}</span>
                      </p>
                    </div>
                  )}
                </div>

                {mode === 'login' ? (
                  <label className="flex items-center gap-2.5 text-[13px] text-slate-600 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 rounded border-slate-300 accent-[#1D63FF]"
                    />
                    <span>Rester connecté sur cet appareil</span>
                  </label>
                ) : (
                  <label className="flex items-start gap-2.5 text-[12.5px] text-slate-600 cursor-pointer select-none leading-snug">
                    <input
                      type="checkbox"
                      checked={acceptedTerms}
                      onChange={(e) => setAcceptedTerms(e.target.checked)}
                      className="w-4 h-4 mt-0.5 rounded border-slate-300 accent-[#1D63FF]"
                    />
                    <span>
                      J&apos;accepte les conditions d&apos;utilisation et la politique de confidentialité de CreativHub Africa.
                    </span>
                  </label>
                )}

                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-[13px] text-rose-600 font-medium bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5"
                  >
                    {error}
                  </motion.p>
                )}

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.015, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  className={`group w-full py-3.5 px-5 rounded-xl text-white font-semibold text-[15px] flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer ${
                    mode === 'signup' && role === 'creatif'
                      ? 'bg-[#FF7A00] hover:bg-[#E86B00] shadow-[0_12px_26px_rgba(255,122,0,0.3)]'
                      : 'bg-[#1D63FF] hover:bg-[#1351DF] shadow-[0_12px_26px_rgba(29,99,255,0.3)]'
                  }`}
                >
                  <span>
                    {mode === 'login' ? 'Se connecter' : 'Créer mon compte gratuitement'}
                  </span>
                  <ArrowRight className="w-4.5 h-4.5 transition-transform duration-200 group-hover:translate-x-1" />
                </motion.button>
              </form>

              {/* Quick Demo Access */}
              <div className="relative my-5">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200" />
                </div>
                <div className="relative flex justify-center text-[12px]">
                  <span className="bg-white px-3 text-slate-400">ou continuez en un clic</span>
                </div>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                onClick={() =>
                  completeAuth({
                    name: 'Dene Abdoul Gaffar',
                    email: 'dene.gaffar@creativhub.africa',
                    role: 'creatif',
                  })
                }
                className="w-full py-3 px-4 rounded-xl border border-slate-200 hover:border-[#1D63FF] bg-slate-50 hover:bg-[#EEF4FF] text-[#0B1736] text-[13.5px] font-semibold transition-colors cursor-pointer"
              >
                Connexion rapide : Dene Abdoul Gaffar
              </motion.button>
            </>
          )}
        </motion.div>
      </main>
    </div>
  );
};
