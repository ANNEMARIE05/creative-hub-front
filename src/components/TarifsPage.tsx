import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check } from 'lucide-react';
import { PRICING_TIERS, formatFcfa } from '../data/creativhubData';

interface TarifsPageProps {
  onSelectPlan: (role: 'creatif' | 'entreprise') => void;
}

export const TarifsPage: React.FC<TarifsPageProps> = ({ onSelectPlan }) => {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly');

  return (
    <div className="min-h-[75vh]">
      <section className="bg-[#051029] text-white py-8 sm:py-11 px-4 sm:px-6 text-center">
        <div className="max-w-[900px] mx-auto">
          <h1 className="font-display font-bold text-[23px] sm:text-[36px] tracking-tight">
            Des tarifs transparents, adaptés au marché africain
          </h1>
          <p className="mt-2 text-[13.5px] sm:text-[15px] text-slate-300 max-w-xl mx-auto">
            Démarrez gratuitement et évoluez à votre rythme. Paiements acceptés par Wave, Orange Money, MTN MoMo et carte bancaire.
          </p>

          {/* Segmented billing toggle with spring highlight */}
          <div className="mt-6 inline-flex items-center p-1 bg-white/10 rounded-xl border border-white/15">
            {(
              [
                { id: 'monthly', label: 'Mensuel' },
                { id: 'annual', label: 'Annuel (-20%)' },
              ] as const
            ).map((opt) => {
              const active = billing === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setBilling(opt.id)}
                  className={`relative px-4 py-2 rounded-lg text-[13.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active ? 'text-[#0B1736]' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="billing-toggle-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-white"
                    />
                  )}
                  <span className="relative z-10">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PRICING_TIERS.map((tier, idx) => {
            const price = billing === 'monthly' ? tier.monthlyFcfa : tier.annualFcfa;
            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24, delay: idx * 0.06 }}
                className={`rounded-2xl p-5 sm:p-7 flex flex-col justify-between ${
                  tier.highlight
                    ? 'bg-[#071535] text-white border-2 border-[#FF7A00] shadow-[0_18px_38px_rgba(7,21,53,0.2)]'
                    : 'bg-white text-[#0B1736] border border-slate-200 shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display font-bold text-[20px]">{tier.name}</h2>
                    {tier.highlight && (
                      <span className="text-[12px] font-semibold text-[#FF7A00]">
                        Le plus choisi
                      </span>
                    )}
                  </div>
                  <p
                    className={`mt-1.5 text-[13.5px] leading-relaxed ${
                      tier.highlight ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {tier.audience}
                  </p>

                  <div className="mt-6 pb-6 border-b border-current/10 overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`${tier.id}-${billing}`}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.18 }}
                        className="inline-flex items-baseline"
                      >
                        <span className="font-display font-extrabold text-[30px] sm:text-[32px] tabular-nums">
                          {price === 0 ? 'Gratuit' : formatFcfa(price)}
                        </span>
                        {price > 0 && (
                          <span
                            className={`text-[13px] ml-1.5 ${
                              tier.highlight ? 'text-slate-300' : 'text-slate-500'
                            }`}
                          >
                            / mois
                          </span>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <ul className="mt-6 space-y-3 text-[14px]">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className={`w-4.5 h-4.5 shrink-0 mt-0.5 ${
                            tier.highlight ? 'text-[#FF7A00]' : 'text-[#1D63FF]'
                          }`}
                        />
                        <span className={tier.highlight ? 'text-slate-200' : 'text-slate-700'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() =>
                    onSelectPlan(tier.id === 'entreprise' ? 'entreprise' : 'creatif')
                  }
                  className={`mt-8 w-full py-3 rounded-xl font-semibold text-[14.5px] transition-colors cursor-pointer ${
                    tier.highlight
                      ? 'bg-[#FF7A00] hover:bg-[#E86B00] text-white'
                      : 'bg-[#1D63FF] hover:bg-[#1351DF] text-white'
                  }`}
                >
                  {tier.ctaLabel}
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
