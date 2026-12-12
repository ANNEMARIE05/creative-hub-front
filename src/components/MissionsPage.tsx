import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Briefcase,
  Clock,
  CheckCircle2,
  Plus,
  X,
  Send,
} from 'lucide-react';
import {
  CATEGORIES,
  COUNTRIES,
  CountryCode,
  MISSIONS,
  MissionItem,
  formatFcfa,
} from '../data/creativhubData';
import { CountryFlag } from './CountryFlag';

interface MissionsPageProps {
  appliedMissionIds: string[];
  onApplyMission: (missionId: string) => void;
}

export const MissionsPage: React.FC<MissionsPageProps> = ({
  appliedMissionIds,
  onApplyMission,
}) => {
  const [missions, setMissions] = useState<MissionItem[]>(MISSIONS);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [applyingMission, setApplyingMission] = useState<MissionItem | null>(null);
  const [pitch, setPitch] = useState('');
  const [proposedRate, setProposedRate] = useState('');
  const [publishOpen, setPublishOpen] = useState(false);

  // Publish mission form state
  const [newTitle, setNewTitle] = useState('');
  const [newCompany, setNewCompany] = useState('');
  const [newCategoryId, setNewCategoryId] = useState('graphiste');
  const [newCountry, setNewCountry] = useState<CountryCode>('CI');
  const [newBudget, setNewBudget] = useState('250000');
  const [newDesc, setNewDesc] = useState('');

  const filteredMissions = useMemo(() => {
    if (selectedCategory === 'all') return missions;
    return missions.filter((m) => m.categoryId === selectedCategory);
  }, [missions, selectedCategory]);

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyingMission || !pitch.trim()) return;
    onApplyMission(applyingMission.id);
    setApplyingMission(null);
    setPitch('');
    setProposedRate('');
  };

  const handlePublishSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newCompany.trim() || !newDesc.trim()) return;
    const cat = CATEGORIES.find((c) => c.id === newCategoryId) ?? CATEGORIES[0];
    const cityMap: Record<CountryCode, string> = {
      CI: 'Abidjan',
      SN: 'Dakar',
      CM: 'Douala',
      BJ: 'Cotonou',
      BF: 'Ouagadougou',
      TG: 'Lomé',
      MA: 'Casablanca',
    };
    const numericBudget = Math.max(15000, Number(newBudget) || 200000);
    const created: MissionItem = {
      id: `m-${Date.now()}`,
      title: newTitle.trim(),
      company: newCompany.trim(),
      city: cityMap[newCountry],
      countryCode: newCountry,
      categoryId: cat.id,
      categoryLabel: cat.title,
      budgetMin: numericBudget,
      budgetMax: Math.round(numericBudget * 1.35),
      duration: '2 à 4 semaines',
      postedAt: 'À l’instant',
      applicantsCount: 0,
      remote: true,
      description: newDesc.trim(),
      requirements: ['Portfolio pertinent', 'Disponibilité rapide'],
    };
    setMissions((prev) => [created, ...prev]);
    setPublishOpen(false);
    setNewTitle('');
    setNewCompany('');
    setNewDesc('');
  };

  return (
    <div className="min-h-[75vh]">
      <section className="bg-[#051029] text-white py-7 sm:py-10 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-5">
          <div>
            <h1 className="font-display font-bold text-[23px] sm:text-[34px] tracking-tight">
              Trouver une mission
            </h1>
            <p className="mt-1.5 sm:mt-2 text-[13.5px] sm:text-[15px] text-slate-300 max-w-2xl">
              Postulez aux briefs publiés par des entreprises et startups africaines, avec paiements protégés en FCFA.
            </p>
          </div>
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setPublishOpen(true)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:py-3 rounded-xl bg-[#FF7A00] hover:bg-[#E86B00] text-white font-semibold text-[14px] sm:text-[14.5px] shadow-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-4.5 h-4.5" />
            <span>Publier une mission</span>
          </motion.button>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">
        {/* Category filter bar */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-6">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`relative px-3.5 py-2 rounded-lg text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCategory === 'all'
                ? 'text-white'
                : 'bg-white border border-slate-200 text-slate-600 hover:text-[#0B1736]'
            }`}
          >
            {selectedCategory === 'all' && (
              <motion.span
                layoutId="missions-cat-pill"
                transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                className="absolute inset-0 rounded-lg bg-[#0B1736]"
              />
            )}
            <span className="relative z-10">Toutes les missions ({missions.length})</span>
          </button>
          {CATEGORIES.slice(0, 6).map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`relative px-3.5 py-2 rounded-lg text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === cat.id
                  ? 'text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:text-[#0B1736]'
              }`}
            >
              {selectedCategory === cat.id && (
                <motion.span
                  layoutId="missions-cat-pill"
                  transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-[#1D63FF]"
                />
              )}
              <span className="relative z-10">{cat.title}</span>
            </button>
          ))}
        </div>

        {/* Mission Cards */}
        <div className="space-y-4">
          {filteredMissions.map((mission) => {
            const isApplied = appliedMissionIds.includes(mission.id);
            return (
              <motion.article
                key={mission.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-[0_2px_10px_rgba(11,23,54,0.03)] hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-slate-500">
                      <span className="font-semibold text-[#1D63FF]">
                        {mission.categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1.5">
                        <CountryFlag code={mission.countryCode} size="xs" />
                        {mission.city} ({mission.remote ? 'Télétravail possible' : 'Sur site'})
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{mission.postedAt}</span>
                    </div>

                    <h2 className="mt-2 font-display font-bold text-[17px] sm:text-[19px] text-[#0B1736]">
                      {mission.title}
                    </h2>

                    <p className="mt-1 text-[13px] sm:text-[13.5px] font-medium text-slate-600">
                      {mission.company}
                    </p>

                    <p className="mt-2.5 sm:mt-3 text-[13px] sm:text-[14px] text-slate-600 leading-relaxed max-w-3xl">
                      {mission.description}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-slate-400" />
                        Durée : {mission.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <Briefcase className="w-4 h-4 text-slate-400" />
                        {mission.applicantsCount + (isApplied ? 1 : 0)} propositions
                      </span>
                    </div>
                  </div>

                  <div className="lg:w-[240px] shrink-0 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-between gap-3 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                    <div className="lg:text-right">
                      <div className="text-[11.5px] text-slate-400">Budget indicatif</div>
                      <div className="font-display font-extrabold text-[16px] sm:text-[17px] text-[#0B1736] tabular-nums">
                        {formatFcfa(mission.budgetMin)} – {formatFcfa(mission.budgetMax)}
                      </div>
                    </div>

                    {isApplied ? (
                      <div className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-50 text-emerald-700 text-[13.5px] font-semibold">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>Candidature envoyée</span>
                      </div>
                    ) : (
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => {
                          setApplyingMission(mission);
                          setProposedRate(String(mission.budgetMin));
                        }}
                        className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#1D63FF] hover:bg-[#1351DF] text-white text-[13.5px] font-semibold transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Postuler à la mission
                      </motion.button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Apply Modal */}
      <AnimatePresence>
        {applyingMission && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setApplyingMission(null)}
              className="absolute inset-0 bg-[#051029]/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-2xl p-5 sm:p-6 shadow-2xl border border-slate-200"
            >
              <div className="flex items-start justify-between gap-3 mb-4">
                <div>
                  <h3 className="font-display font-bold text-[18px] text-[#0B1736]">
                    Envoyer une proposition
                  </h3>
                  <p className="text-[13px] text-slate-500 mt-0.5">
                    {applyingMission.title} · {applyingMission.company}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setApplyingMission(null)}
                  className="p-1.5 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleApplySubmit} className="space-y-4">
                <div>
                  <label className="block text-[13px] font-medium text-slate-700 mb-1">
                    Votre tarif proposé (FCFA)
                  </label>
                  <input
                    type="number"
                    required
                    value={proposedRate}
                    onChange={(e) => setProposedRate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-[14px] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1D63FF]/30 focus:border-[#1D63FF]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-slate-700 mb-1">
                    Votre message de présentation
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={pitch}
                    onChange={(e) => setPitch(e.target.value)}
                    placeholder="Expliquez votre approche, vos références similaires et vos délais..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#1D63FF]/30 focus:border-[#1D63FF]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#FF7A00] hover:bg-[#E86B00] text-white font-semibold text-[14.5px] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Soumettre ma candidature</span>
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Publish Mission Modal */}
      <AnimatePresence>
        {publishOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPublishOpen(false)}
              className="absolute inset-0 bg-[#051029]/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-2xl p-5 sm:p-6 shadow-2xl border border-slate-200"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-bold text-[19px] text-[#0B1736]">
                  Publier un nouveau besoin
                </h3>
                <button
                  type="button"
                  onClick={() => setPublishOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handlePublishSubmit} className="space-y-3.5">
                <div>
                  <label className="block text-[13px] font-medium text-slate-700 mb-1">
                    Intitulé de la mission
                  </label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Ex: Création de 10 visuels pour campagne lancement"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-[14px]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[13px] font-medium text-slate-700 mb-1">
                      Entreprise
                    </label>
                    <input
                      type="text"
                      required
                      value={newCompany}
                      onChange={(e) => setNewCompany(e.target.value)}
                      placeholder="Ex: Savane Digital"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-[14px]"
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-medium text-slate-700 mb-1">
                      Budget de départ (FCFA)
                    </label>
                    <input
                      type="number"
                      required
                      min={15000}
                      value={newBudget}
                      onChange={(e) => setNewBudget(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-[14px] tabular-nums"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[13px] font-medium text-slate-700 mb-1">
                      Métier recherché
                    </label>
                    <select
                      value={newCategoryId}
                      onChange={(e) => setNewCategoryId(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-[14px]"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[13px] font-medium text-slate-700 mb-1">
                      Pays
                    </label>
                    <select
                      value={newCountry}
                      onChange={(e) => setNewCountry(e.target.value as CountryCode)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-[14px]"
                    >
                      {COUNTRIES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-slate-700 mb-1">
                    Description du projet
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    placeholder="Objectifs, livrables attendus et échéance..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-[14px]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#1D63FF] hover:bg-[#1351DF] text-white font-semibold text-[14.5px] transition-colors cursor-pointer"
                >
                  Publier sur CreativHub Africa
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
