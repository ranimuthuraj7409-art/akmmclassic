import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Droplets, Leaf, Award, MessageCircle } from 'lucide-react';
import { ThreeHeroShowcase } from './ThreeHeroShowcase';

interface HeroProps {
  onExploreClick: () => void;
  onOpenScentFinder: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onOpenScentFinder }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FFF5F7] via-[#FFFDF8] to-[#FAF3E6] text-stone-900 border-b border-[#D99A24]/20">
      {/* Background delicate botanical textures & radiant golden glows (Light Theme) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/src/assets/images/hero_akmm_botanical_lifestyle_1793814221317.jpg"
          alt="AKMM Classic Handcrafted Botanicals and Essential Oils"
          className="w-full h-full object-cover object-center opacity-10 mix-blend-multiply"
          referrerPolicy="no-referrer"
        />
        {/* Luminous light aura orbs blending Crimson Pink, Metallic Gold, and Champagne Gold */}
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-gradient-to-br from-[#D41450]/15 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#FFD36A]/30 via-[#D99A24]/15 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-[#D41450]/10 rounded-full blur-2xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Brand Story & Call to Actions (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Official Box Packaging Announcement Badge */}
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="#official-box"
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-[#D41450]/15 via-[#FFD36A]/20 to-[#D99A24]/15 border border-[#D99A24]/50 text-xs font-bold text-[#D41450] hover:scale-[1.02] transition-all shadow-xs"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#D99A24]" />
                <span>Official 150g & 75g Box Packaging Revealed · Explore 3D View →</span>
              </a>
            </div>

            {/* Elegant brand kicker blending Crimson Pink & Metallic Gold */}
            <div className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[#D41450]">
              <span>Handcrafted In Tenkasi</span>
              <span aria-hidden="true" className="text-[#D99A24]">✦</span>
              <span className="text-[#D99A24]">100% Organic Science</span>
              <span aria-hidden="true" className="text-[#D99A24]">✦</span>
              <span>Western Ghats Harvest</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-cinzel text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-stone-950 leading-[1.15] text-balance">
              Pure by Nature, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D41450] via-[#D99A24] to-[#D41450]">
                Royal by Tradition.
              </span>
            </h1>

            {/* Subtext with high legibility on light background */}
            <p className="text-base sm:text-lg text-stone-700 max-w-2xl font-normal leading-relaxed">
              Experience the sovereign radiance of <strong className="text-stone-950 font-semibold">AKMM Classic</strong>. Slow-cured cold process bathing soaps, gentle plant-powered laundry care, and steam-distilled essential oils crafted with wild-foraged botanicals from the sacred foothills of Tenkasi, Tamil Nadu.
            </p>

            {/* Primary Action Buttons blending Crimson Pink, Metallic Gold, and Champagne Gold */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={onExploreClick}
                className="px-6 py-3.5 bg-gradient-to-r from-[#D41450] via-[#D99A24] to-[#D41450] hover:opacity-95 text-white font-bold text-sm rounded-xl shadow-lg shadow-[#D41450]/20 hover:shadow-xl transition-all flex items-center gap-2 group cursor-pointer"
              >
                <span>Explore Catalog</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#FFD36A]" />
              </button>

              <button
                onClick={onOpenScentFinder}
                className="px-5 py-3.5 bg-white text-stone-900 border-2 border-[#D99A24] hover:bg-[#FFFBF2] hover:border-[#D41450] font-bold text-sm rounded-xl transition-all shadow-sm flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#D99A24]" />
                <span>Find Your Ritual Quiz</span>
              </button>

              <a
                href="https://wa.me/917558828671?text=Hello%20AKMM%20Classic!%20I%20would%20like%20to%20place%20an%20order%20for%20your%20organic%20soaps%20and%20essential%20oils."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#D41450] hover:text-[#b80e42] transition-colors underline-offset-4 hover:underline py-2"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>Quick WhatsApp Order (7558828671)</span>
              </a>
            </div>

            {/* Brand Proof Points */}
            <div className="pt-6 border-t border-stone-200/90 flex flex-wrap items-center gap-y-3 gap-x-6 text-xs text-stone-700 font-medium">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#D41450]" />
                <span>Zero Synthetic Sulfates</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Droplets className="w-4 h-4 text-[#D99A24]" />
                <span>Cold-Pressed Virgin Oils</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Leaf className="w-4 h-4 text-[#D41450]" />
                <span>100% Biodegradable</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#D99A24]" />
                <span>Tenkasi Heritage Craft</span>
              </div>
            </div>

          </div>

          {/* Right Column: 3D Interactive Studio Showcase in Luminous Light Pedestal (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <ThreeHeroShowcase />
            <div className="pt-3 text-center text-xs text-stone-600 font-medium">
              <span className="text-[#D41450] font-bold">AKMM Classic Sovereign Medallion</span>
              <span className="mx-1.5 text-stone-400">·</span>
              <span>Tenkasi Flagship Workshop</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
