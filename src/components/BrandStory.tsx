import React, { useState } from 'react';
import { ShieldCheck, Sparkles, MapPin, Droplets, Sun, Award, Flower2, HeartHandshake } from 'lucide-react';
import { BRAND_STORY } from '../data/products';

export const BrandStory: React.FC = () => {
  const [activeOdyssey, setActiveOdyssey] = useState<number>(0);

  const odysseySteps = [
    {
      step: '01',
      title: 'Wild Foothill Foraging in Tenkasi',
      sub: 'The Sacred Western Ghats Biosphere',
      desc: 'Our journey begins in Tenkasi, nestled at the lush foothills of the Western Ghats where natural water cascades through mineral-rich granite rock beds. Here, our local foragers gather wild Kasturi Manjal, raw wild honey, sacred red sandalwood, and native neem leaves at dawn when botanical oils are at their highest concentration.',
      icon: MapPin,
      badge: 'Ethical Wild Harvesting',
      stat: '100% Native Tamil Nadu Flora'
    },
    {
      step: '02',
      title: '45-Day Slow Cold Saponification',
      sub: 'Zero Heat Destruction of Phytochemicals',
      desc: 'Unlike commercial soaps manufactured via harsh heat boiling that strip away healing vegetable glycerin, AKMM Classic adheres to the ancient 45-day cold process. Raw virgin coconut oils and unrefined shea butters are gently emulsified, poured by hand into seasoned wooden molds, and left to slowly cure for six weeks in aerated shade.',
      icon: Sun,
      badge: 'Ancestral Cold Curing',
      stat: '45 Days Natural Maturation'
    },
    {
      step: '03',
      title: 'Copper Alembic Steam Distillation',
      sub: 'Therapeutic-Grade Essential Oils',
      desc: 'Our essential oils are extracted via slow steam distillation using artisanal copper alembic condensers. From the misty blue gum trees of Nilgiri to the sacred heartwood of Mysore, steam gently carries the volatile aromatic terpenes without petrochemical solvents, capturing the unadulterated healing soul of the plants.',
      icon: Droplets,
      badge: 'Solvent-Free Extraction',
      stat: '0% Synthetic Fillers'
    },
    {
      step: '04',
      title: 'Gentle Eco-Friendly Home Science',
      sub: 'Biodegradable Laundry Purity',
      desc: 'Recognizing that what touches your clothing touches your bloodstream all day long, AKMM Classic engineered an organic laundry solution powered by wild soapnut (Reetha) saponins and cold-pressed citrus bio-enzymes. It thoroughly cleans fabrics while protecting your hands and returning clean, non-toxic water to the soil.',
      icon: Flower2,
      badge: 'Greywater Safe & Non-Toxic',
      stat: 'Zero Phosphates & Bleach'
    }
  ];

  return (
    <section id="story" className="py-24 bg-gradient-to-b from-[#FFFDF9] via-[#FFF5F8] to-[#FAF4E8] text-stone-900 relative overflow-hidden scroll-mt-20 border-y border-[#D99A24]/20">
      
      {/* Background ambient lighting (Luminous Champagne & Crimson pink) */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#D41450]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-[#FFD36A]/25 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Brand Crest & Title Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[#D41450] px-3.5 py-1.5 rounded-full bg-white border border-[#D99A24]/40 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#D99A24]" />
            <span>The AKMM Classic Heritage</span>
            <Sparkles className="w-3.5 h-3.5 text-[#D99A24]" />
          </div>

          <h2 className="font-cinzel text-3xl sm:text-5xl font-extrabold tracking-tight text-stone-950 leading-tight">
            The Sovereign Standard of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D41450] via-[#D99A24] to-[#D41450]">
              Organic Craftsmanship
            </span>
          </h2>

          <p className="text-sm sm:text-base text-stone-700 font-normal leading-relaxed">
            Born along Vallam Main Road, opposite to the iconic RK Mahal in Tenkasi, Tamil Nadu. We believe personal wellness and home care should be as pure as the rain that falls upon the Western Ghats.
          </p>
        </div>

        {/* The Golden Lion Meaning Showcase (Light Card) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white/95 border-2 border-[#D99A24]/35 rounded-3xl p-6 sm:p-10 shadow-[0_20px_50px_rgba(212,20,80,0.06)]">
          
          <div className="lg:col-span-5 flex flex-col items-center justify-center text-center p-4">
            <div className="relative group">
              <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full bg-white p-2 border-2 border-[#D99A24] shadow-[0_0_40px_rgba(217,154,36,0.3)] group-hover:scale-105 group-hover:rotate-3 transition-transform duration-500">
                <img
                  src="/assets/aistudio/WhatsApp_Image_2026-11-01_at_12.15.54_PM__1__1e372144.jpeg"
                  alt="AKMM Classic Golden Lion Royal Emblem"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#D41450] to-[#D99A24] text-white text-[10px] uppercase font-bold tracking-widest px-4 py-1 rounded-full shadow-md whitespace-nowrap">
                Royalty & Truth
              </div>
            </div>

            <h3 className="font-cinzel text-xl font-bold text-stone-950 mt-6">
              The Roar of Absolute Purity
            </h3>
            <p className="text-xs text-stone-600 mt-2 max-w-sm font-normal leading-relaxed">
              The lion signifies fearless devotion to truth. We never compromise on ingredients, never dilute with toxic synthetics, and never rush the time required by nature.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-[#FFFDF9] border border-[#D99A24]/20 hover:border-[#D41450]/40 transition-colors shadow-xs space-y-2">
              <div className="w-8 h-8 rounded-lg bg-[#D41450]/10 flex items-center justify-center text-[#D41450]">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h4 className="font-cinzel text-sm font-bold text-stone-900">Zero Chemical Adulteration</h4>
              <p className="text-xs text-stone-600 font-light leading-relaxed">
                Free from sodium lauryl sulfate (SLS), artificial hardening agents, parabens, phthalates, and synthetic chemical perfumes.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FFFDF9] border border-[#D99A24]/20 hover:border-[#D41450]/40 transition-colors shadow-xs space-y-2">
              <div className="w-8 h-8 rounded-lg bg-[#D99A24]/15 flex items-center justify-center text-[#D99A24]">
                <Droplets className="w-4 h-4" />
              </div>
              <h4 className="font-cinzel text-sm font-bold text-stone-900">Retained Natural Glycerin</h4>
              <p className="text-xs text-stone-600 font-light leading-relaxed">
                Our slow cold curing retains 100% of the precious plant glycerin, offering immediate barrier nourishment and silky skin hydration.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FFFDF9] border border-[#D99A24]/20 hover:border-[#D41450]/40 transition-colors shadow-xs space-y-2">
              <div className="w-8 h-8 rounded-lg bg-[#FFD36A]/40 flex items-center justify-center text-[#D99A24]">
                <MapPin className="w-4 h-4" />
              </div>
              <h4 className="font-cinzel text-sm font-bold text-stone-900">Rooted in Tenkasi</h4>
              <p className="text-xs text-stone-600 font-light leading-relaxed">
                Produced locally in Tenkasi, supporting local botanical farmers, sustainable tribal foragers, and traditional soap artisans.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FFFDF9] border border-[#D99A24]/20 hover:border-[#D41450]/40 transition-colors shadow-xs space-y-2">
              <div className="w-8 h-8 rounded-lg bg-[#D41450]/10 flex items-center justify-center text-[#D41450]">
                <Award className="w-4 h-4" />
              </div>
              <h4 className="font-cinzel text-sm font-bold text-stone-900">Direct Artisan Trust</h4>
              <p className="text-xs text-stone-600 font-light leading-relaxed">
                From our workshop to your home with direct phone and WhatsApp customer support (+91 7558828671) anytime you need guidance.
              </p>
            </div>
          </div>

        </div>

        {/* Interactive 4-Stage Craft Odyssey */}
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs uppercase font-bold tracking-widest text-[#D41450]">
              Step-by-Step Creation
            </span>
            <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-stone-950">
              The 4 Stages of the AKMM Odyssey
            </h3>
          </div>

          {/* Stepper Navigation */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {odysseySteps.map((step, idx) => {
              const active = activeOdyssey === idx;
              const Icon = step.icon;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveOdyssey(idx)}
                  className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                    active
                      ? 'bg-gradient-to-r from-[#D41450] via-[#D99A24] to-[#D41450] text-white border-transparent shadow-lg shadow-[#D41450]/20'
                      : 'bg-white border-stone-200 hover:border-[#D99A24]/50 hover:bg-[#FFFDF9] text-stone-700 shadow-xs'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`font-mono text-xs font-bold ${active ? 'text-[#FFD36A]' : 'text-stone-400'}`}>
                      {step.step}
                    </span>
                    <Icon className={`w-4 h-4 ${active ? 'text-[#FFD36A]' : 'text-[#D41450]'}`} />
                  </div>
                  <div className={`mt-3 font-cinzel text-xs font-bold leading-snug ${active ? 'text-white' : 'text-stone-900'}`}>
                    {step.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Odyssey Deep Dive Card */}
          <div className="p-8 sm:p-10 rounded-3xl bg-white border-2 border-[#D99A24]/40 shadow-xl space-y-4 animate-fadeIn">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs uppercase tracking-widest font-bold text-white bg-[#D41450] px-3 py-1 rounded-md shadow-xs">
                {odysseySteps[activeOdyssey].badge}
              </span>
              <span className="text-xs font-mono text-[#D99A24] font-bold">
                ✦ {odysseySteps[activeOdyssey].stat}
              </span>
            </div>

            <h4 className="font-cinzel text-2xl font-bold text-stone-950">
              {odysseySteps[activeOdyssey].title}
            </h4>

            <p className="text-sm sm:text-base text-stone-700 font-normal leading-relaxed max-w-4xl">
              {odysseySteps[activeOdyssey].desc}
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
