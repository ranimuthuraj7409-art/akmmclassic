import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { Product, ProductCategory } from '../types';
import { ProductCard } from './ProductCard';

interface ProductGalleryProps {
  products: Product[];
  selectedCategory: ProductCategory;
  onSelectCategory: (category: ProductCategory) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({
  products,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onQuickView,
  onAddToCart,
}) => {
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  // Categories configuration
  const categories: { id: ProductCategory; label: string; count: number }[] = [
    { id: 'all', label: 'All Creations', count: products.length },
    { id: 'soaps', label: 'Bathing Soaps', count: products.filter(p => p.category === 'soaps').length },
    { id: 'oils', label: 'Essential Oils', count: products.filter(p => p.category === 'oils').length },
    { id: 'laundry', label: 'Eco Laundry', count: products.filter(p => p.category === 'laundry').length },
    { id: 'gift-sets', label: 'Royal Gift Sets', count: products.filter(p => p.category === 'gift-sets').length },
  ];

  // Filtering & Sorting logic
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
        const query = searchQuery.toLowerCase().trim();
        const matchesSearch =
          !query ||
          p.name.toLowerCase().includes(query) ||
          (p.tamilName && p.tamilName.toLowerCase().includes(query)) ||
          p.shortDescription.toLowerCase().includes(query) ||
          p.ingredients.some(ing => ing.toLowerCase().includes(query)) ||
          p.scentNotes.top.some(n => n.toLowerCase().includes(query)) ||
          p.scentNotes.heart.some(n => n.toLowerCase().includes(query));
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        // default: featured / bestsellers first
        return (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0);
      });
  }, [products, selectedCategory, searchQuery, sortBy]);

  return (
    <section id="products" className="py-20 bg-[#FFFDF9] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="flex items-center justify-center gap-2 text-xs font-bold tracking-widest uppercase text-[#D41450]">
            <Sparkles className="w-3.5 h-3.5 text-[#D99A24]" />
            <span>Artisanal Botanical Catalog</span>
            <Sparkles className="w-3.5 h-3.5 text-[#D99A24]" />
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl font-extrabold text-stone-950 tracking-tight">
            Curated Organic Formulas
          </h2>
          <p className="text-sm sm:text-base text-stone-600 font-normal">
            Formulated without petrochemicals, mineral oils, or artificial musks. Handcrafted with botanical extracts grown in the sacred soils of Tamil Nadu.
          </p>
        </div>

        {/* Filter Bar & Controls Container */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 p-2.5 bg-white rounded-2xl border-2 border-[#D99A24]/30 shadow-sm">
          
          {/* Segmented Category Buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`px-4 py-2 text-xs font-bold rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-[#D41450] via-[#D99A24] to-[#D41450] text-white shadow-md'
                      : 'text-stone-700 hover:text-stone-950 hover:bg-stone-100'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className={`ml-1.5 text-[10px] font-mono tabular-nums ${active ? 'text-[#FFD36A]' : 'text-stone-400'}`}>
                    ({cat.count})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search & Sort Area */}
          <div className="flex items-center gap-3">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                type="text"
                placeholder="Search neem, rose, aloe, sandal, oils..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-9 pr-8 py-2 bg-white text-xs text-stone-900 rounded-xl border border-stone-200 focus:outline-none focus:border-[#D99A24] focus:ring-1 focus:ring-[#D99A24]"
              />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Sort Selector */}
            <div className="flex items-center gap-1.5 shrink-0 bg-white px-3 py-1.5 rounded-xl border border-stone-200">
              <SlidersHorizontal className="w-3.5 h-3.5 text-stone-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                aria-label="Sort products by"
                className="bg-transparent text-xs font-medium text-stone-700 focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

        </div>

        {/* Quick Botanical Ingredient Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-1">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-stone-500 font-semibold">By Key Ingredient:</span>
            {['Neem', 'Rose', 'Aloe', 'Sandalwood', 'Turmeric', 'Charcoal', 'Honey'].map((kw) => {
              const isSelected = searchQuery.toLowerCase() === kw.toLowerCase();
              return (
                <button
                  key={kw}
                  onClick={() => {
                    onSelectCategory('all');
                    onSearchChange(isSelected ? '' : kw);
                  }}
                  className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#D41450] text-white shadow-xs'
                      : 'bg-white border border-[#D99A24]/30 text-stone-700 hover:border-[#D41450] hover:text-[#D41450]'
                  }`}
                >
                  {kw}
                </button>
              );
            })}
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="text-[11px] font-semibold text-[#D41450] hover:underline ml-1 cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          <div className="text-xs text-stone-500">
            Showing <strong className="text-stone-900 font-mono tabular-nums">{filteredProducts.length}</strong> creations
          </div>
        </div>

        {/* Product Grid (3-column desktop baseline) */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={onQuickView}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl border border-stone-200 p-8 space-y-4">
            <div className="w-12 h-12 mx-auto rounded-full bg-stone-100 flex items-center justify-center text-stone-400">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="font-cinzel text-lg font-bold text-stone-800">
              No matching creations found
            </h3>
            <p className="text-xs text-stone-500 max-w-sm mx-auto">
              We couldn&apos;t find any item matching &ldquo;{searchQuery}&rdquo; in this category. Try searching for &ldquo;sandalwood&rdquo;, &ldquo;eucalyptus&rdquo;, or &ldquo;laundry&rdquo;.
            </p>
            <button
              onClick={() => {
                onSearchChange('');
                onSelectCategory('all');
              }}
              className="px-5 py-2.5 bg-gradient-to-r from-[#D41450] to-[#D99A24] text-white text-xs font-bold rounded-xl shadow-xs hover:opacity-95 transition-opacity"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
