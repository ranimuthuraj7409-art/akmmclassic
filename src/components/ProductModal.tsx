import React, { useState } from 'react';
import { X, Plus, Minus, Check, Star, ShieldCheck, MessageCircle, Sparkles, Wind, Leaf, HeartHandshake, Box, Image as ImageIcon } from 'lucide-react';
import { Product } from '../types';
import { ThreeProductViewer } from './ThreeProductViewer';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, variantId?: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedVariantId, setSelectedVariantId] = useState<string>('150g');
  const [activeTab, setActiveTab] = useState<'botanicals' | 'scent' | 'ritual'>('botanicals');
  const [isAdded, setIsAdded] = useState(false);
  const [viewMode, setViewMode] = useState<'photo' | '3d'>('photo');

  if (!product) return null;

  const currentVariant = product.variants?.find((v) => v.id === selectedVariantId) || product.variants?.[0];
  const activePrice = currentVariant ? currentVariant.price : product.price;
  const activeOriginalPrice = currentVariant?.originalPrice || product.originalPrice;
  const activeWeight = currentVariant ? currentVariant.weight : product.weightOrVolume;

  const handleAdd = () => {
    onAddToCart(product, quantity, currentVariant?.id);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 900);
  };

  const whatsappMessage = encodeURIComponent(
    `Hello AKMM Classic! I want to order:\n• Product: ${product.name} (${activeWeight})\n• Quantity: ${quantity}\n• Price: ₹${activePrice * quantity}\n\nPlease let me know the payment and delivery procedure to my address.`
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div 
        className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-[#D99A24]/30 my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 hover:bg-white text-stone-600 hover:text-stone-950 shadow-sm transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 max-h-[85vh] overflow-y-auto md:overflow-visible">
          
          {/* Left Column: Product Showcase Photo & Badges (5 cols) */}
          <div className="md:col-span-5 bg-stone-100 relative min-h-[340px] md:min-h-full flex flex-col justify-between p-6">
            
            {/* View Mode Switcher: Photo vs 3D Model */}
            <div className="flex items-center justify-center gap-1.5 bg-stone-200/70 p-1.5 rounded-xl mb-3 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setViewMode('3d')}
                className={`flex-1 py-1.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  viewMode === '3d'
                    ? 'bg-gradient-to-r from-[#D41450] to-[#D99A24] text-white shadow-sm font-bold'
                    : 'text-stone-700 hover:text-stone-950'
                }`}
              >
                <Box className="w-3.5 h-3.5" />
                <span>3D Interactive</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('photo')}
                className={`flex-1 py-1.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  viewMode === 'photo'
                    ? 'bg-white text-stone-950 shadow-sm font-bold'
                    : 'text-stone-700 hover:text-stone-950'
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Studio Photo</span>
              </button>
            </div>

            {/* Display 3D Viewer or Photo */}
            {viewMode === '3d' ? (
              <ThreeProductViewer product={product} />
            ) : (
              <div className="relative aspect-square rounded-xl overflow-hidden shadow-md border border-stone-200">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                {product.tag && (
                  <div className="absolute top-3 left-3 bg-gradient-to-r from-[#D41450] to-[#D99A24] text-white text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded shadow">
                    {product.tag}
                  </div>
                )}
              </div>
            )}

            {/* Quick Botanical Badges */}
            <div className="mt-4 pt-4 border-t border-stone-200/80 space-y-2 text-xs text-stone-600">
              <div className="flex items-center gap-2">
                <Leaf className="w-4 h-4 text-[#D99A24] shrink-0" />
                <span>Harvested from Tenkasi Western Ghats</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D41450] shrink-0" />
                <span>Zero Sulfates, Parabens, or Artificial Musks</span>
              </div>
              <div className="flex items-center gap-2">
                <HeartHandshake className="w-4 h-4 text-[#D41450] shrink-0" />
                <span>Hand-poured & slow-cured by traditional artisans</span>
              </div>
            </div>
          </div>

          {/* Right Column: Details, Scent Pyramid, Purchase Controls (7 cols) */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            
            {/* Header info */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold uppercase tracking-wider text-[#D41450]">
                  {product.categoryLabel} · {product.weightOrVolume}
                </span>
                <div className="flex items-center gap-1 text-stone-700">
                  <Star className="w-3.5 h-3.5 fill-[#D99A24] text-[#D99A24]" />
                  <span className="font-bold">{product.rating}</span>
                  <span className="text-stone-400">({product.reviewCount} reviews)</span>
                </div>
              </div>

              <h2 className="font-cinzel text-2xl font-bold text-stone-900 leading-tight">
                {product.name}
              </h2>
              {product.tamilName && (
                <p className="text-xs text-stone-500 font-medium italic">
                  {product.tamilName}
                </p>
              )}

              <div className="flex items-baseline gap-3 pt-1">
                <span className="text-2xl font-bold font-mono tabular-nums text-stone-950">
                  ₹{activePrice * quantity}
                </span>
                {activeOriginalPrice && (
                  <span className="text-sm text-stone-400 line-through font-mono tabular-nums">
                    ₹{activeOriginalPrice * quantity}
                  </span>
                )}
                <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded">
                  In Stock & Ready to Dispatch
                </span>
              </div>

              {/* Variant Selector for dual-size items (e.g. 150g vs 75g soap box) */}
              {product.variants && product.variants.length > 0 && (
                <div className="pt-2">
                  <span className="text-xs font-bold text-stone-700 block mb-1.5">
                    Select Box Size:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setSelectedVariantId(v.id)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                          (currentVariant?.id || '150g') === v.id
                            ? 'bg-gradient-to-r from-[#D41450] to-[#D99A24] text-white shadow-xs'
                            : 'bg-stone-100 text-stone-700 border border-stone-200 hover:border-stone-400'
                        }`}
                      >
                        <span>{v.label}</span>
                        <span className="font-mono text-[11px] opacity-90">₹{v.price}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Interactive Tab Switcher */}
            <div className="border-b border-stone-200">
              <div className="flex items-center gap-6 text-xs font-semibold">
                <button
                  onClick={() => setActiveTab('botanicals')}
                  className={`pb-2 transition-colors relative cursor-pointer ${
                    activeTab === 'botanicals'
                      ? 'text-[#D41450] border-b-2 border-[#D41450] font-bold'
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  Formulation & Ingredients
                </button>
                <button
                  onClick={() => setActiveTab('scent')}
                  className={`pb-2 transition-colors relative cursor-pointer flex items-center gap-1 ${
                    activeTab === 'scent'
                      ? 'text-[#D41450] border-b-2 border-[#D41450] font-bold'
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  <Wind className="w-3.5 h-3.5 text-[#D99A24]" />
                  <span>Aroma Pyramid</span>
                </button>
                <button
                  onClick={() => setActiveTab('ritual')}
                  className={`pb-2 transition-colors relative cursor-pointer ${
                    activeTab === 'ritual'
                      ? 'text-[#D41450] border-b-2 border-[#D41450] font-bold'
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  The Daily Ritual
                </button>
              </div>
            </div>

            {/* Tab 1: Formulation & Botanicals */}
            {activeTab === 'botanicals' && (
              <div className="space-y-4 text-xs text-stone-600 animate-fadeIn">
                <p className="leading-relaxed font-light text-stone-700">
                  {product.fullDescription}
                </p>

                <div>
                  <h4 className="font-semibold text-stone-900 mb-1.5 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#D99A24]" />
                    <span>Botanical Actives & Ingredients:</span>
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-stone-600">
                    {product.ingredients.map((ing, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        <span className="text-[#D41450]">✦</span>
                        <span>{ing}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-stone-900 mb-1.5">Key Organic Benefits:</h4>
                  <ul className="space-y-1 text-stone-600">
                    {product.benefits.map((b, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Tab 2: Scent Notes Pyramid */}
            {activeTab === 'scent' && (
              <div className="space-y-4 py-2 animate-fadeIn text-xs">
                <p className="text-stone-600 font-light">
                  AKMM Classic formulations use pure steam-distilled essential oils and botanical macerations, unfolding across three sensorial aromatic tiers:
                </p>

                <div className="space-y-2.5 bg-[#FAF7F2] p-4 rounded-xl border border-[#D99A24]/30">
                  {/* Top Notes */}
                  <div className="p-2.5 bg-white rounded-lg border border-stone-200">
                    <div className="text-[10px] uppercase font-bold text-[#D41450] tracking-wider mb-0.5">
                      Top Notes (Immediate First Impression · 0 - 15 mins)
                    </div>
                    <div className="font-semibold text-stone-800 text-sm">
                      {product.scentNotes.top.join(' · ')}
                    </div>
                  </div>

                  {/* Heart Notes */}
                  <div className="p-2.5 bg-white rounded-lg border border-stone-200">
                    <div className="text-[10px] uppercase font-bold text-[#D99A24] tracking-wider mb-0.5">
                      Heart Notes (The Botanical Soul · 15 mins - 2 hours)
                    </div>
                    <div className="font-semibold text-stone-800 text-sm">
                      {product.scentNotes.heart.join(' · ')}
                    </div>
                  </div>

                  {/* Base Notes */}
                  <div className="p-2.5 bg-white rounded-lg border border-stone-200">
                    <div className="text-[10px] uppercase font-bold text-[#D41450] tracking-wider mb-0.5">
                      Base Notes (Enduring Sacred Warmth · 2 - 8 hours)
                    </div>
                    <div className="font-semibold text-stone-800 text-sm">
                      {product.scentNotes.base.join(' · ')}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 3: The Daily Ritual */}
            {activeTab === 'ritual' && (
              <div className="space-y-4 py-2 animate-fadeIn text-xs text-stone-600">
                <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
                  <h4 className="font-cinzel text-sm font-bold text-stone-900">
                    Recommended Usage & Storage
                  </h4>
                  <p className="leading-relaxed">
                    {product.usageInstructions}
                  </p>
                </div>

                <div className="p-3 bg-amber-50/60 rounded-lg border border-amber-200/80 text-amber-900">
                  <p className="font-medium text-[11px]">
                    ✨ Artisanal Tip: Because our soaps and oils contain zero synthetic hardening chemicals or petroleum preservatives, keep them stored away from standing water on a slatted soap dish to maximize longevity.
                  </p>
                </div>
              </div>
            )}

            {/* Purchase & Order Actions */}
            <div className="pt-4 border-t border-stone-200 space-y-3">
              <div className="flex items-center gap-4">
                {/* Quantity Stepper */}
                <div className="flex items-center border border-stone-300 rounded-lg p-1 bg-stone-50">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className="p-1.5 text-stone-600 hover:text-stone-950 disabled:opacity-30 cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center text-xs font-mono font-bold tabular-nums text-stone-900">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-1.5 text-stone-600 hover:text-stone-950 cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Add to Bag Button */}
                <button
                  onClick={handleAdd}
                  className={`flex-1 py-3 px-4 rounded-lg font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md ${
                    isAdded
                      ? 'bg-emerald-600 text-white'
                      : 'bg-gradient-to-r from-[#D41450] via-[#D99A24] to-[#D41450] hover:opacity-95 text-white hover:shadow-lg'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added to Your Bag</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4 text-[#FFD36A]" />
                      <span>Add to Bag (₹{activePrice * quantity})</span>
                    </>
                  )}
                </button>
              </div>

              {/* Direct WhatsApp Order CTA */}
              <a
                href={`https://wa.me/917558828671?text=${whatsappMessage}`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 px-4 bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/40 text-[#128C7E] font-semibold text-xs rounded-lg flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>Quick WhatsApp Order Direct with Tenkasi Team (7558828671)</span>
              </a>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
