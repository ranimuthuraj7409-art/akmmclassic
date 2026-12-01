import React, { useState } from 'react';
import { Sparkles, ArrowRight, RotateCcw, Check, ShoppingBag, Eye, X } from 'lucide-react';
import { Product } from '../types';

interface ScentFinderQuizProps {
  products: Product[];
  isOpen: boolean;
  onClose: () => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const ScentFinderQuiz: React.FC<ScentFinderQuizProps> = ({
  products,
  isOpen,
  onClose,
  onQuickView,
  onAddToCart,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedGoal, setSelectedGoal] = useState<string>('');
  const [selectedAroma, setSelectedAroma] = useState<string>('');
  const [matchedProduct, setMatchedProduct] = useState<Product | null>(null);

  if (!isOpen) return null;

  const goalOptions = [
    {
      id: 'glow',
      title: 'Royal Radiance & Golden Glow',
      desc: 'Skin brightening with ancestral herbs & saffron',
      tag: 'Skincare',
    },
    {
      id: 'sleep',
      title: 'Deep Slumber & Stress Release',
      desc: 'Calming aromatherapy for tranquil nighttime rest',
      tag: 'Relaxation',
    },
    {
      id: 'eco-home',
      title: 'Non-Toxic Home & Crisp Linens',
      desc: 'Plant-powered washing free of harsh chemicals',
      tag: 'Home Care',
    },
    {
      id: 'purify',
      title: 'Detoxifying & Antiseptic Care',
      desc: 'Clear blemishes with wild neem & Kasturi turmeric',
      tag: 'Detox',
    },
  ];

  const aromaOptions = [
    {
      id: 'sandalwood',
      title: 'Warm Mysore Sandalwood & Saffron',
      desc: 'Rich, sacred, deeply grounding and opulent',
    },
    {
      id: 'eucalyptus',
      title: 'Crisp Nilgiri Eucalyptus & Forest Herbs',
      desc: 'Invigorating, clearing, and breathing ease',
    },
    {
      id: 'rose-vetiver',
      title: 'Damask Rose & Cooling Khus Root',
      desc: 'Dewy floral elegance and soothing body chill',
    },
    {
      id: 'honey-citrus',
      title: 'Raw Mountain Honey & Fresh Lemon',
      desc: 'Gentle, comforting sweetness and sun-kissed brightness',
    },
  ];

  const handleSelectGoal = (goalId: string) => {
    setSelectedGoal(goalId);
    setStep(2);
  };

  const handleSelectAroma = (aromaId: string) => {
    setSelectedAroma(aromaId);

    // Matching algorithm
    let matchedId = 'soap-red-sandalwood';
    if (selectedGoal === 'glow' && aromaId === 'sandalwood') matchedId = 'soap-red-sandalwood';
    else if (selectedGoal === 'sleep' || aromaId === 'eucalyptus') matchedId = 'oil-nilgiri-eucalyptus';
    else if (selectedGoal === 'eco-home') matchedId = 'laundry-citrus-eucalyptus-liquid';
    else if (selectedGoal === 'purify') matchedId = 'soap-wild-turmeric-neem';
    else if (aromaId === 'rose-vetiver') matchedId = 'soap-damask-rose-vetiver';
    else if (aromaId === 'sandalwood') matchedId = 'oil-royal-mysore-sandalwood';
    else if (aromaId === 'honey-citrus') matchedId = 'soap-goatmilk-forest-honey';
    else matchedId = 'set-golden-lion-heritage';

    const found = products.find((p) => p.id === matchedId) || products[0];
    setMatchedProduct(found);
    setStep(3);
  };

  const resetQuiz = () => {
    setStep(1);
    setSelectedGoal('');
    setSelectedAroma('');
    setMatchedProduct(null);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div 
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#D99A24]/40 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Banner with 3-Color Blend */}
        <div className="bg-gradient-to-r from-[#D41450] via-[#D99A24] to-[#D41450] text-white p-6 sm:p-8 relative shadow-sm">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Close Quiz"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[#FFD36A] mb-1">
            <Sparkles className="w-4 h-4 text-[#FFD36A]" />
            <span>Interactive Botanical Ritual Matcher</span>
          </div>

          <h3 className="font-cinzel text-xl sm:text-2xl font-bold">
            Find Your Signature Royal Formula
          </h3>
          <p className="text-xs text-white/90 mt-1 font-normal max-w-md">
            Answer 2 quick questions to discover your personalized AKMM Classic organic creation.
          </p>

          {/* Progress Indicators */}
          <div className="flex items-center gap-2 mt-4">
            <div className={`h-1.5 flex-1 rounded-full transition-all ${step >= 1 ? 'bg-[#FFD36A]' : 'bg-white/25'}`} />
            <div className={`h-1.5 flex-1 rounded-full transition-all ${step >= 2 ? 'bg-[#FFD36A]' : 'bg-white/25'}`} />
            <div className={`h-1.5 flex-1 rounded-full transition-all ${step === 3 ? 'bg-[#FFD36A]' : 'bg-white/25'}`} />
          </div>
        </div>

        {/* Step 1: Wellness Desire */}
        {step === 1 && (
          <div className="p-6 sm:p-8 space-y-4 animate-fadeIn">
            <div className="text-xs font-semibold text-[#D41450] uppercase tracking-wider">
              Step 1 of 2: Your Botanical Aspiration
            </div>
            <h4 className="font-cinzel text-lg font-bold text-stone-900">
              What is your primary care or wellness desire today?
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {goalOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => handleSelectGoal(opt.id)}
                  className="p-4 rounded-xl border border-stone-200 hover:border-[#D99A24] bg-stone-50/50 hover:bg-[#FAF7F2] text-left transition-all hover:shadow-md group cursor-pointer"
                >
                  <div className="text-[10px] uppercase font-bold text-[#D41450] tracking-wider mb-1">
                    {opt.tag}
                  </div>
                  <div className="font-bold text-stone-900 text-sm group-hover:text-[#D41450] transition-colors">
                    {opt.title}
                  </div>
                  <div className="text-xs text-stone-500 font-light mt-1">
                    {opt.desc}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Scent Notes */}
        {step === 2 && (
          <div className="p-6 sm:p-8 space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#D41450] uppercase tracking-wider">
                Step 2 of 2: Sensorial Profile
              </span>
              <button
                onClick={() => setStep(1)}
                className="text-xs text-stone-500 hover:text-stone-800 underline"
              >
                Back to step 1
              </button>
            </div>

            <h4 className="font-cinzel text-lg font-bold text-stone-900">
              Which aromatic fragrance profile naturally calms and uplifts you?
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {aromaOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => handleSelectAroma(opt.id)}
                  className="p-4 rounded-xl border border-stone-200 hover:border-[#D99A24] bg-stone-50/50 hover:bg-[#FAF7F2] text-left transition-all hover:shadow-md group cursor-pointer"
                >
                  <div className="font-bold text-stone-900 text-sm group-hover:text-[#D41450] transition-colors">
                    {opt.title}
                  </div>
                  <div className="text-xs text-stone-500 font-light mt-1">
                    {opt.desc}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Reveal Result */}
        {step === 3 && matchedProduct && (
          <div className="p-6 sm:p-8 space-y-6 animate-fadeIn">
            <div className="text-center space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded">
                ✦ Perfect Ayurvedic Pairing Found
              </span>
              <h4 className="font-cinzel text-xl sm:text-2xl font-bold text-stone-900">
                Your Recommended Ritual Creation
              </h4>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#D99A24]/40 flex flex-col sm:flex-row items-center gap-5">
              <img
                src={matchedProduct.image}
                alt={matchedProduct.name}
                className="w-28 h-28 object-cover rounded-xl shadow-md border border-stone-200 shrink-0"
              />
              <div className="space-y-1.5 flex-1 text-center sm:text-left">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#D41450]">
                  {matchedProduct.categoryLabel} · {matchedProduct.weightOrVolume}
                </span>
                <h5 className="font-cinzel text-lg font-bold text-stone-900">
                  {matchedProduct.name}
                </h5>
                <p className="text-xs text-stone-600 line-clamp-2 font-light">
                  {matchedProduct.shortDescription}
                </p>
                <div className="text-base font-bold font-mono text-stone-900 pt-1">
                  ₹{matchedProduct.price}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3">
              <button
                onClick={() => {
                  onAddToCart(matchedProduct);
                  onClose();
                }}
                className="w-full sm:flex-1 py-3 px-4 bg-gradient-to-r from-[#D41450] via-[#D99A24] to-[#D41450] hover:opacity-95 text-white font-bold text-xs sm:text-sm rounded-lg flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-[#FFD36A]" />
                <span>Add to My Bag (₹{matchedProduct.price})</span>
              </button>

              <button
                onClick={() => {
                  onClose();
                  onQuickView(matchedProduct);
                }}
                className="w-full sm:w-auto py-3 px-4 border-2 border-[#D99A24] text-[#D41450] hover:bg-[#FFFDF9] font-bold text-xs sm:text-sm rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Eye className="w-4 h-4 text-[#D99A24]" />
                <span>Inspect Formula</span>
              </button>

              <button
                onClick={resetQuiz}
                className="p-3 text-stone-400 hover:text-stone-700 transition-colors"
                title="Restart Quiz"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
