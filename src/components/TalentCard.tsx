import React from 'react';
import { motion } from 'motion/react';
import { Heart, Star, ArrowUpRight } from 'lucide-react';
import { TalentProfile, formatFcfa } from '../data/creativhubData';
import { CountryFlag } from './CountryFlag';
import { TiltCard } from './TiltCard';

interface TalentCardProps {
  talent: TalentProfile;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onSelectTalent: (talent: TalentProfile) => void;
  showPrice?: boolean;
}

export const TalentCard: React.FC<TalentCardProps> = ({
  talent,
  isFavorite,
  onToggleFavorite,
  onSelectTalent,
  showPrice = true,
}) => {
  return (
    <TiltCard
      maxTilt={6}
      glareColor="rgba(29, 99, 255, 0.14)"
      className="bg-white rounded-2xl border border-slate-200/85 p-4 sm:p-5 card-depth hover:border-[#1D63FF]/45 transition-colors flex flex-col justify-between h-full w-full"
    >
      <div>
        <div className="flex items-start gap-3 sm:gap-4">
          {/* Larger high-impact portrait */}
          <button
            type="button"
            onClick={() => onSelectTalent(talent)}
            className="relative w-[74px] h-[88px] sm:w-[90px] sm:h-[106px] rounded-xl overflow-hidden bg-slate-100 shrink-0 cursor-pointer shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D63FF]"
            aria-label={`Ouvrir le profil de ${talent.name}`}
          >
            <img
              src={talent.avatar}
              alt={talent.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top group-hover/tilt:scale-110 transition-transform duration-500 ease-out"
            />
          </button>

          {/* Info column */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <button
                  type="button"
                  onClick={() => onSelectTalent(talent)}
                  className="font-display font-bold text-[15.5px] sm:text-[17px] text-[#0B1736] hover:text-[#1D63FF] transition-colors truncate cursor-pointer text-left"
                >
                  {talent.name}
                </button>
                {talent.verified && (
                  <svg
                    viewBox="0 0 20 20"
                    className="w-4.5 h-4.5 text-[#1D63FF] shrink-0"
                    fill="currentColor"
                    aria-label="Profil vérifié"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.78 }}
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite(talent.id);
                }}
                aria-label={
                  isFavorite
                    ? `Retirer ${talent.name} des favoris`
                    : `Ajouter ${talent.name} aux favoris`
                }
                className="relative p-1.5 -mt-1 -mr-1.5 rounded-full hover:bg-rose-50 text-slate-400 hover:text-rose-500 transition-colors cursor-pointer shrink-0"
              >
                <motion.span
                  key={isFavorite ? 'fav-on' : 'fav-off'}
                  initial={{ scale: 0.55 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 520, damping: 16 }}
                  className="block"
                >
                  <Heart
                    className={`w-4.5 h-4.5 transition-colors ${
                      isFavorite ? 'fill-rose-500 text-rose-500' : ''
                    }`}
                  />
                </motion.span>
              </motion.button>
            </div>

            <p className="text-[12.5px] sm:text-[13.5px] font-semibold text-[#1D63FF] truncate mt-0.5">
              {talent.role}
            </p>

            <div className="flex items-center gap-1.5 mt-1.5 sm:mt-2 text-[12px] sm:text-[12.5px] text-slate-500 min-w-0">
              <CountryFlag code={talent.countryCode} size="xs" />
              <span className="truncate">
                {talent.city}, {talent.country}
              </span>
            </div>

            <div className="flex items-center gap-1.5 mt-1.5 sm:mt-2 text-[12.5px] sm:text-[13px] tabular-nums">
              <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400 text-amber-400 shrink-0" />
              <span className="font-bold text-[#0B1736]">{talent.rating.toFixed(1)}</span>
              <span className="text-slate-400">({talent.reviewsCount} avis)</span>
            </div>
          </div>
        </div>

        {/* Clean inline skills preview */}
        <p className="mt-3 sm:mt-3.5 text-[11.5px] sm:text-[12px] text-slate-500 truncate">
          {talent.skills.slice(0, 3).join(' · ')}
        </p>
      </div>

      <div>
        {showPrice && (
          <div className="mt-3 sm:mt-3.5 pt-2.5 sm:pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-[12px] sm:text-[12.5px]">
            <span className="text-slate-500 truncate">{talent.responseTime}</span>
            <span className="font-display font-bold text-[13.5px] sm:text-[14px] text-[#0B1736] tabular-nums whitespace-nowrap shrink-0">
              Dès {formatFcfa(talent.startingPrice)}
            </span>
          </div>
        )}

        <motion.button
          type="button"
          whileHover={{ scale: 1.015 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onSelectTalent(talent)}
          className="mt-3.5 sm:mt-4 w-full py-2.5 px-4 rounded-xl border border-[#B9D1FF] bg-[#F4F8FF] hover:bg-[#1D63FF] text-[#1D63FF] hover:text-white hover:border-[#1D63FF] text-[13px] sm:text-[13.5px] font-semibold inline-flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer whitespace-nowrap"
        >
          <span>Voir le profil</span>
          <ArrowUpRight className="w-4 h-4" />
        </motion.button>
      </div>
    </TiltCard>
  );
};
