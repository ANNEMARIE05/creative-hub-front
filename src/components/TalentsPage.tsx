import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Search, SlidersHorizontal, Heart, X } from 'lucide-react';
import {
  CATEGORIES,
  COUNTRIES,
  CountryCode,
  TALENTS,
  TalentProfile,
} from '../data/creativhubData';
import { TalentCard } from './TalentCard';

interface TalentsPageProps {
  initialQuery?: string;
  initialCategoryId?: string;
  initialCountryCode?: CountryCode | 'ALL';
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onSelectTalent: (talent: TalentProfile) => void;
}

export const TalentsPage: React.FC<TalentsPageProps> = ({
  initialQuery = '',
  initialCategoryId = 'all',
  initialCountryCode = 'ALL',
  favorites,
  onToggleFavorite,
  onSelectTalent,
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [categoryId, setCategoryId] = useState(initialCategoryId);
  const [countryCode, setCountryCode] = useState<CountryCode | 'ALL'>(initialCountryCode);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [sortBy, setSortBy] = useState<'rating' | 'price-asc' | 'reviews'>('rating');

  React.useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  React.useEffect(() => {
    setCategoryId(initialCategoryId);
  }, [initialCategoryId]);

  React.useEffect(() => {
    setCountryCode(initialCountryCode);
  }, [initialCountryCode]);

  const filteredTalents = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = TALENTS.filter((t) => {
      if (categoryId !== 'all' && t.categoryId !== categoryId) return false;
      if (countryCode !== 'ALL' && t.countryCode !== countryCode) return false;
      if (onlyFavorites && !favorites.includes(t.id)) return false;
      if (q) {
        const hay = `${t.name} ${t.role} ${t.city} ${t.country} ${t.skills.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.startingPrice - b.startingPrice;
      if (sortBy === 'reviews') return b.reviewsCount - a.reviewsCount;
      return b.rating - a.rating || b.reviewsCount - a.reviewsCount;
    });
  }, [query, categoryId, countryCode, onlyFavorites, favorites, sortBy]);

  const resetFilters = () => {
    setQuery('');
    setCategoryId('all');
    setCountryCode('ALL');
    setOnlyFavorites(false);
    setSortBy('rating');
  };

  return (
    <div className="min-h-[75vh]">
      {/* Dark Navy Page Header */}
      <section className="bg-[#051029] text-white py-7 sm:py-10 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto">
          <h1 className="font-display font-bold text-[23px] sm:text-[34px] tracking-tight">
            Trouver un talent créatif
          </h1>
          <p className="mt-1.5 sm:mt-2 text-[13.5px] sm:text-[15px] text-slate-300 max-w-2xl">
            Explorez des profils vérifiés à Abidjan, Dakar, Douala, Cotonou et Ouagadougou pour vos projets design, vidéo, développement et marketing.
          </p>

          {/* Search & Quick Filter Bar */}
          <div className="mt-5 sm:mt-6 grid grid-cols-2 md:grid-cols-12 gap-2.5 sm:gap-3">
            <div className="col-span-2 md:col-span-5 relative flex items-center bg-white rounded-xl">
              <Search className="w-4.5 h-4.5 text-slate-400 ml-3 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Graphiste, React Native, DaVinci, Dakar..."
                aria-label="Rechercher un talent"
                className="w-full py-2.5 sm:py-3 pl-2.5 pr-9 text-[13.5px] sm:text-[14px] text-[#0B1736] placeholder:text-slate-400 bg-transparent focus:outline-none rounded-xl"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Effacer la recherche"
                  className="absolute right-2.5 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="col-span-2 sm:col-span-1 md:col-span-3">
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                aria-label="Filtrer par métier"
                className="w-full py-2.5 sm:py-3 px-3 sm:px-3.5 rounded-xl bg-white text-[#0B1736] text-[13px] sm:text-[14px] font-medium focus:outline-none focus:ring-2 focus:ring-[#FF7A00] cursor-pointer"
              >
                <option value="all">Tous les métiers</option>
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-span-1 md:col-span-2">
              <select
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value as CountryCode | 'ALL')}
                aria-label="Filtrer par pays"
                className="w-full py-2.5 sm:py-3 px-3 sm:px-3.5 rounded-xl bg-white text-[#0B1736] text-[13px] sm:text-[14px] font-medium focus:outline-none focus:ring-2 focus:ring-[#FF7A00] cursor-pointer"
              >
                <option value="ALL">Tous les pays</option>
                {COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-span-1 md:col-span-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'rating' | 'price-asc' | 'reviews')}
                aria-label="Trier les résultats"
                className="w-full py-2.5 sm:py-3 px-3 sm:px-3.5 rounded-xl bg-white text-[#0B1736] text-[13px] sm:text-[14px] font-medium focus:outline-none focus:ring-2 focus:ring-[#FF7A00] cursor-pointer"
              >
                <option value="rating">Mieux notés</option>
                <option value="reviews">Plus d&apos;avis</option>
                <option value="price-asc">Tarif croissant</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Results & Category Tabs */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 max-w-full">
            <button
              type="button"
              onClick={() => setCategoryId('all')}
              className={`relative px-3.5 py-2 rounded-lg text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                categoryId === 'all'
                  ? 'text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:text-[#0B1736]'
              }`}
            >
              {categoryId === 'all' && (
                <motion.span
                  layoutId="talents-cat-pill"
                  transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-[#0B1736]"
                />
              )}
              <span className="relative z-10">Tous</span>
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategoryId(c.id)}
                className={`relative px-3.5 py-2 rounded-lg text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  categoryId === c.id
                    ? 'text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-[#0B1736]'
                }`}
              >
                {categoryId === c.id && (
                  <motion.span
                    layoutId="talents-cat-pill"
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[#1D63FF]"
                  />
                )}
                <span className="relative z-10">{c.title}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setOnlyFavorites((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[13px] font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                onlyFavorites
                  ? 'border-rose-300 bg-rose-50 text-rose-600'
                  : 'border-slate-200 bg-white text-slate-600 hover:text-[#0B1736]'
              }`}
            >
              <Heart className={`w-4 h-4 ${onlyFavorites ? 'fill-rose-500 text-rose-500' : ''}`} />
              <span>Favoris ({favorites.length})</span>
            </button>

            <span className="text-[13px] text-slate-500 tabular-nums">
              {filteredTalents.length} profil{filteredTalents.length > 1 ? 's' : ''}
            </span>
          </div>
        </div>

        {filteredTalents.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <SlidersHorizontal className="w-9 h-9 text-slate-300 mx-auto mb-3" />
            <h2 className="font-display font-bold text-[18px] text-[#0B1736]">
              Aucun talent ne correspond à ces critères
            </h2>
            <p className="mt-1.5 text-[14px] text-slate-500">
              Essayez d&apos;élargir votre recherche ou de réinitialiser les filtres.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 px-5 py-2.5 rounded-xl bg-[#1D63FF] hover:bg-[#1351DF] text-white text-[14px] font-semibold transition-colors cursor-pointer"
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTalents.map((talent, idx) => (
              <motion.div
                key={talent.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 280, damping: 24, delay: idx * 0.04 }}
              >
                <TalentCard
                  talent={talent}
                  isFavorite={favorites.includes(talent.id)}
                  onToggleFavorite={onToggleFavorite}
                  onSelectTalent={onSelectTalent}
                  showPrice
                />
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
