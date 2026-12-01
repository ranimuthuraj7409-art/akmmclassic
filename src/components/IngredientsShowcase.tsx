import React, { useState } from 'react';
import { Leaf, Sparkles, MapPin, ArrowRight, ShieldCheck, Droplets } from 'lucide-react';
import { ORGANIC_INGREDIENTS, OrganicIngredient } from '../data/products';

interface IngredientsShowcaseProps {
  onSelectIngredient: (keyword: string) => void;
}

export const IngredientsShowcase: React.FC<IngredientsShowcaseProps> = ({
  onSelectIngredient,
}) => {
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const categories = ['All', 'Purifying', 'Hydrating', 'Glow & Radiance', 'Base Oil', 'Aromatherapy'];

  const filteredIngredients =
    activeFilter === 'All'
      ? ORGANIC_INGREDIENTS
      : ORGANIC_INGREDIENTS.filter((ing) => ing.category === activeFilter);

  return (
    <section
      id="ingredients"
      className="py-20 bg-gradient-to-b from-[#FFFDF9] via-[#FFF8FA] to-[#FFFDF9] scroll-mt-20 border-b border-[#D99A24]/20 relative overflow-hidden"
    >
      {/* Subtle Ambient Light Orbs */}
      <div className="absolute -top-24 right-0 w-96 h-96 bg-gradient-to-bl from-[#FFD36A]/25 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -left-24 w-96 h-96 bg-gradient-to-tr from-[#D41450]/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative space-y-12">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#D99A24]/40 text-[#D41450] text-xs font-bold uppercase tracking-widest shadow-xs">
            <Leaf className="w-3.5 h-3.5 text-[#D99A24]" />
            <span>100% Pure Botanical Ingredients</span>
          </div>

          <h2 className="font-cinzel text-3xl sm:text-4xl font-extrabold text-stone-950 tracking-tight">
            Nature&apos;s Finest Ingredients,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D41450] via-[#D99A24] to-[#D41450]">
              Cold-Preserved
            </span>
          </h2>

          <p className="text-sm sm:text-base text-stone-600 font-normal">
            Every AKMM Classic bathing soap, eco laundry wash, and essential oil begins with wild-harvested herbs, fresh aloe pulp, medicinal neem, fragrant Damask rose petals, and wooden-pressed coconut oil from Tamil Nadu.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => {
            const active = activeFilter === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 text-xs font-bold rounded-full transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#D41450] via-[#D99A24] to-[#D41450] text-white shadow-md'
                    : 'bg-white text-stone-700 border border-[#D99A24]/30 hover:border-[#D41450] hover:text-[#D41450]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Ingredients Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredIngredients.map((ing: OrganicIngredient) => (
            <article
              key={ing.id}
              className="group bg-white rounded-2xl border border-[#D99A24]/30 hover:border-[#D41450]/60 p-5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-4 hover:-translate-y-1"
            >
              <div className="space-y-3">
                {/* Header badge + botanical color indicator */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FFF5F8] text-[#D41450] border border-[#D41450]/20">
                    {ing.category}
                  </span>
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-white shadow-sm shrink-0"
                    style={{ backgroundColor: ing.accentColor }}
                    title={`Natural Hue: ${ing.name}`}
                  />
                </div>

                {/* Ingredient Title & Tamil Name */}
                <div>
                  <h3 className="font-cinzel text-base font-bold text-stone-950 group-hover:text-[#D41450] transition-colors">
                    {ing.name}
                  </h3>
                  <p className="text-xs text-[#D99A24] font-semibold mt-0.5">
                    {ing.tamilName}
                  </p>
                  <p className="text-[11px] text-stone-400 italic font-serif">
                    {ing.botanicalName}
                  </p>
                </div>

                {/* Highlighted Benefit */}
                <div className="p-2.5 rounded-xl bg-gradient-to-r from-[#FFF9FA] to-[#FFFDF4] border border-[#D99A24]/25 text-xs font-semibold text-stone-800 flex items-start gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#D99A24] shrink-0 mt-0.5" />
                  <span>{ing.benefit}</span>
                </div>

                {/* Description */}
                <p className="text-xs text-stone-600 leading-relaxed font-normal">
                  {ing.description}
                </p>
              </div>

              {/* Footer: Origin + Filter Products Action */}
              <div className="pt-3 border-t border-stone-100 space-y-2.5">
                <div className="flex items-center gap-1.5 text-[11px] text-stone-500">
                  <MapPin className="w-3 h-3 text-[#D41450] shrink-0" />
                  <span className="truncate">{ing.origin}</span>
                </div>

                <button
                  onClick={() => onSelectIngredient(ing.searchKeyword)}
                  className="w-full py-2 px-3 rounded-xl bg-[#FFFDF9] hover:bg-gradient-to-r hover:from-[#D41450] hover:to-[#D99A24] text-[#D41450] hover:text-white border border-[#D99A24]/40 hover:border-transparent text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Shop {ing.searchKeyword} Creations</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Purity Guarantee Strip */}
        <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#FFF5F8] via-[#FFFDF5] to-[#FFF8EA] border border-[#D99A24]/40 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-r from-[#D41450] to-[#D99A24] text-white shadow-xs">
              <ShieldCheck className="w-5 h-5 text-[#FFD36A]" />
            </div>
            <div>
              <h4 className="font-cinzel text-sm font-bold text-stone-950">
                100% Transparent Botanical Sourcing
              </h4>
              <p className="text-xs text-stone-600">
                Zero SLS, zero parabens, zero mineral oil, zero synthetic bleaching agents across every product.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-bold text-[#D41450]">
            <span className="flex items-center gap-1.5">
              <Droplets className="w-4 h-4 text-[#D99A24]" />
              Cold-Pressed Chekku Oils
            </span>
            <span className="text-[#D99A24]">✦</span>
            <span>45-Day Natural Cure</span>
          </div>
        </div>
      </div>
    </section>
  );
};
