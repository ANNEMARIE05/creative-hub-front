import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  Star,
  Heart,
  Clock,
  CheckCircle2,
  Send,
  Briefcase,
  X,
  Share2,
  Check,
  Sparkles,
} from 'lucide-react';
import { TalentProfile, formatFcfa } from '../data/creativhubData';
import { CountryFlag } from './CountryFlag';

interface TalentProfilePageProps {
  talent: TalentProfile;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onBack: () => void;
}

export const TalentProfilePage: React.FC<TalentProfilePageProps> = ({
  talent,
  isFavorite,
  onToggleFavorite,
  onBack,
}) => {
  const [contactOpen, setContactOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [copiedShare, setCopiedShare] = useState(false);
  const [projectTitle, setProjectTitle] = useState('');
  const [budget, setBudget] = useState(String(talent.startingPrice * 2));
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const selectedProject = talent.portfolio.find((p) => p.id === selectedProjectId) ?? null;

  const handleShare = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
      }
    } catch {
      // Ignore clipboard errors in non-HTTPS contexts
    }
    setCopiedShare(true);
    window.setTimeout(() => setCopiedShare(false), 2000);
  };

  const handleSendBrief = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectTitle.trim() || !message.trim()) return;
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setContactOpen(false);
      setProjectTitle('');
      setMessage('');
    }, 1800);
  };

  return (
    <div className="min-h-[75vh] pb-12">
      {/* Navy Banner */}
      <div className="bg-[#051029] text-white pt-6 pb-16 px-4 sm:px-6">
        <div className="max-w-[1100px] mx-auto">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-[14px] font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Retour aux talents</span>
          </button>
        </div>
      </div>

      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 -mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Left Column */}
          <div className="lg:col-span-8 space-y-6">
            {/* Profile Header Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row items-start gap-5">
                <div className="w-24 h-28 rounded-xl overflow-hidden bg-slate-100 shrink-0 shadow-sm">
                  <img
                    src={talent.avatar}
                    alt={talent.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h1 className="font-display font-bold text-[24px] text-[#0B1736]">
                          {talent.name}
                        </h1>
                        {talent.verified && (
                          <CheckCircle2 className="w-5 h-5 text-[#1D63FF] shrink-0" />
                        )}
                      </div>
                      <p className="text-[15px] font-semibold text-[#1D63FF] mt-0.5">
                        {talent.role}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.9 }}
                        onClick={handleShare}
                        aria-label="Partager le profil"
                        className="p-2.5 rounded-xl border border-slate-200 hover:border-[#1D63FF] text-slate-500 hover:text-[#1D63FF] transition-colors cursor-pointer"
                      >
                        {copiedShare ? (
                          <Check className="w-4.5 h-4.5 text-emerald-600" />
                        ) : (
                          <Share2 className="w-4.5 h-4.5" />
                        )}
                      </motion.button>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.85 }}
                        onClick={() => onToggleFavorite(talent.id)}
                        aria-label="Basculer favori"
                        className="p-2.5 rounded-xl border border-slate-200 hover:border-rose-300 text-slate-500 hover:text-rose-500 transition-colors cursor-pointer"
                      >
                        <Heart
                          className={`w-5 h-5 ${
                            isFavorite ? 'fill-rose-500 text-rose-500' : ''
                          }`}
                        />
                      </motion.button>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <CountryFlag code={talent.countryCode} size="xs" />
                      {talent.city}, {talent.country}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">·</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#0B1736] tabular-nums">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      {talent.rating.toFixed(1)} ({talent.reviewsCount} avis)
                    </span>
                    <span aria-hidden="true" className="text-slate-300">·</span>
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                      {talent.completedMissions} missions réalisées
                    </span>
                  </div>

                  <p className="mt-4 text-[14.5px] text-slate-600 leading-relaxed">
                    {talent.bio}
                  </p>

                  {/* Skills clean typographic list */}
                  <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13px] text-slate-700 font-medium">
                    <span className="text-slate-400 font-normal">Expertises :</span>
                    {talent.skills.map((skill, idx) => (
                      <React.Fragment key={skill}>
                        <span>{skill}</span>
                        {idx < talent.skills.length - 1 && (
                          <span aria-hidden="true" className="text-slate-300">·</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                  {/* Quick Mobile CTA so phone users don't have to scroll to the bottom */}
                  <div className="mt-4 lg:hidden flex items-center justify-between gap-3 pt-4 border-t border-slate-100">
                    <div>
                      <div className="text-[11px] text-slate-400">Tarif de départ</div>
                      <div className="font-display font-extrabold text-[18px] text-[#0B1736] tabular-nums">
                        {formatFcfa(talent.startingPrice)}
                      </div>
                    </div>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setContactOpen(true)}
                      className="px-4 py-2.5 rounded-xl bg-[#FF7A00] hover:bg-[#E86B00] text-white font-semibold text-[13.5px] shadow-[0_6px_16px_rgba(255,122,0,0.28)] inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Contacter</span>
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>

            {/* Portfolio Showcase */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">
              <div className="flex items-center justify-between gap-2 mb-4">
                <h2 className="font-display font-bold text-[19px] text-[#0B1736]">
                  Réalisations sélectionnées
                </h2>
                <span className="text-[12px] text-slate-400">Touchez pour explorer</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {talent.portfolio.map((proj) => (
                  <motion.button
                    key={proj.id}
                    type="button"
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedProjectId(proj.id)}
                    className="group text-left rounded-xl border border-slate-200 hover:border-[#1D63FF]/50 overflow-hidden bg-slate-50 transition-all shadow-xs hover:shadow-md cursor-pointer"
                  >
                    <div
                      className="h-32 p-4 flex flex-col justify-between text-white relative overflow-hidden"
                      style={{
                        background: `linear-gradient(135deg, ${proj.palette[0]}, ${proj.palette[1]})`,
                      }}
                    >
                      <span className="text-[11.5px] font-medium text-white/85 flex items-center justify-between">
                        <span>
                          {proj.client} · {proj.year}
                        </span>
                        <Sparkles className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100 transition-opacity" />
                      </span>
                      <h3 className="font-display font-bold text-[17px] leading-snug">
                        {proj.title}
                      </h3>
                    </div>
                    <p className="p-4 text-[13.5px] text-slate-600 leading-relaxed">
                      {proj.summary}
                    </p>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h2 className="font-display font-bold text-[19px] text-[#0B1736] mb-4">
                Avis clients vérifiés
              </h2>
              <div className="divide-y divide-slate-100">
                {talent.reviews.map((rev) => (
                  <div key={rev.id} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-semibold text-[14.5px] text-[#0B1736]">
                          {rev.author}
                        </p>
                        <p className="text-[12.5px] text-slate-500">
                          {rev.company} · {rev.date}
                        </p>
                      </div>
                      <div className="inline-flex items-center gap-1 text-[13px] font-bold text-[#0B1736] tabular-nums">
                        <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                        <span>{rev.rating.toFixed(1)}</span>
                      </div>
                    </div>
                    <p className="mt-2.5 text-[14px] text-slate-600 leading-relaxed">
                      &laquo; {rev.comment} &raquo;
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Booking Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <div className="text-[12.5px] text-slate-500">Tarif de départ</div>
              <div className="font-display font-extrabold text-[28px] text-[#0B1736] tabular-nums mt-0.5">
                {formatFcfa(talent.startingPrice)}
              </div>

              <div className="mt-4 space-y-2.5 text-[13.5px] text-slate-600 border-y border-slate-100 py-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-slate-500">
                    <Clock className="w-4 h-4 text-[#1D63FF]" />
                    Temps de réponse
                  </span>
                  <span className="font-semibold text-[#0B1736]">{talent.responseTime}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Disponibilité</span>
                  <span className="font-semibold text-emerald-700">{talent.availability}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Paiement sécurisé</span>
                  <span className="font-semibold text-[#0B1736]">Wave · OM · Carte</span>
                </div>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setContactOpen(true)}
                className="mt-5 w-full py-3.5 px-4 rounded-xl bg-[#FF7A00] hover:bg-[#E86B00] text-white font-semibold text-[15px] shadow-[0_8px_20px_rgba(255,122,0,0.28)] flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Proposer une mission</span>
              </motion.button>
            </div>
          </aside>
        </div>
      </div>

      {/* Interactive Proposal Modal */}
      <AnimatePresence>
        {contactOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setContactOpen(false)}
              className="absolute inset-0 bg-[#051029]/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl p-5 sm:p-6 border border-slate-200"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-bold text-[19px] text-[#0B1736]">
                  Contacter {talent.name}
                </h3>
                <button
                  type="button"
                  onClick={() => setContactOpen(false)}
                  aria-label="Fermer"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {sent ? (
                <div className="py-8 text-center">
                  <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
                  <p className="font-display font-bold text-[18px] text-[#0B1736]">
                    Proposition envoyée !
                  </p>
                  <p className="mt-1 text-[14px] text-slate-500">
                    {talent.name} reçoit votre brief instantanément ({talent.responseTime.toLowerCase()}).
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSendBrief} className="space-y-4">
                  <div>
                    <label className="block text-[13px] font-medium text-slate-700 mb-1">
                      Titre de votre projet
                    </label>
                    <input
                      type="text"
                      required
                      value={projectTitle}
                      onChange={(e) => setProjectTitle(e.target.value)}
                      placeholder="Ex: Identité visuelle complète pour lancement produit"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#1D63FF]/30 focus:border-[#1D63FF]"
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-medium text-slate-700 mb-1">
                      Budget estimé (FCFA)
                    </label>
                    <input
                      type="number"
                      min={10000}
                      step={5000}
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-[14px] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1D63FF]/30 focus:border-[#1D63FF]"
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-medium text-slate-700 mb-1">
                      Décrivez votre besoin
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Contexte, livrables attendus et date limite souhaitée..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#1D63FF]/30 focus:border-[#1D63FF]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-[#1D63FF] hover:bg-[#1351DF] text-white font-semibold text-[14.5px] transition-colors cursor-pointer"
                  >
                    Envoyer la demande de devis
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {/* Interactive Portfolio Project Preview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProjectId(null)}
              className="absolute inset-0 bg-[#051029]/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
            >
              <div
                className="p-6 text-white relative"
                style={{
                  background: `linear-gradient(135deg, ${selectedProject.palette[0]}, ${selectedProject.palette[1]})`,
                }}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProjectId(null)}
                  aria-label="Fermer l'aperçu"
                  className="absolute top-4 right-4 p-1.5 rounded-lg bg-black/20 hover:bg-black/35 text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
                <p className="text-[12px] font-medium text-white/85">
                  {selectedProject.client} · {selectedProject.year}
                </p>
                <h3 className="mt-1 font-display font-bold text-[22px] leading-snug pr-8">
                  {selectedProject.title}
                </h3>
              </div>
              <div className="p-6 space-y-4">
                <p className="text-[14.5px] text-slate-600 leading-relaxed">
                  {selectedProject.summary}
                </p>
                <div className="flex flex-wrap gap-2">
                  {talent.skills.slice(0, 4).map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[12px] font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    setSelectedProjectId(null);
                    setProjectTitle(`Projet similaire à : ${selectedProject.title}`);
                    setContactOpen(true);
                  }}
                  className="w-full py-3 rounded-xl bg-[#FF7A00] hover:bg-[#E86B00] text-white font-semibold text-[14.5px] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Demander un projet similaire</span>
                </motion.button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
