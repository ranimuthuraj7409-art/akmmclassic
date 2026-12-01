import React, { useState } from 'react';
import { ShoppingBag, Phone, Menu, X, Sparkles } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onSelectCategory: (cat: any) => void;
}

export const Header: React.FC<HeaderProps> = ({ cartCount, onOpenCart, onSelectCategory }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId: string, category?: string) => {
    setMobileMenuOpen(false);
    if (category) {
      onSelectCategory(category);
    }
    const elem = document.getElementById(sectionId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#D99A24]/25 transition-all shadow-[0_4px_20px_rgba(217,154,36,0.06)]">
      {/* Top announcement bar with 3-color royal blend */}
      <div className="bg-gradient-to-r from-[#D41450] via-[#D99A24] to-[#FFD36A] text-stone-950 text-xs py-2 px-4 text-center tracking-wider font-semibold flex items-center justify-center gap-2 shadow-sm">
        <span className="text-white drop-shadow-sm font-bold">AKMM CLASSIC</span>
        <span aria-hidden="true" className="opacity-60">·</span>
        <span className="text-stone-900 font-medium">Handcrafted in Tenkasi with 100% Organic Ingredients</span>
        <span aria-hidden="true" className="opacity-60 hidden sm:inline">·</span>
        <span className="hidden sm:inline font-bold text-white bg-black/20 px-2 py-0.5 rounded text-[11px]">Free All-India Shipping &gt; ₹500</span>
      </div>

      {/* Main Top Bar strictly obeying 3-Zone Contract */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark & Crest */}
        <a 
          href="#" 
          className="flex items-center gap-3 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99A24]"
        >
          <img 
            src="/assets/aistudio/WhatsApp_Image_2026-11-01_at_12.15.54_PM__1__1e372144.jpeg" 
            alt="AKMM Classic Golden Lion Logo"
            className="w-12 h-12 object-contain rounded-full shadow-sm ring-2 ring-[#D99A24]/60 group-hover:scale-105 transition-transform bg-white"
          />
          <div className="flex flex-col">
            <span className="font-cinzel text-xl sm:text-2xl font-extrabold tracking-wider text-[#D41450] group-hover:text-[#b80e42] transition-colors leading-none">
              AKMM <span className="text-[#D99A24]">CLASSIC</span>
            </span>
            <span className="text-[10px] tracking-widest uppercase text-stone-500 font-medium mt-1">
              Pure Organic Living · Tenkasi
            </span>
          </div>
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium text-stone-700">
          <button 
            onClick={() => handleNavClick('products', 'all')}
            className="hover:text-[#D41450] transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
          >
            All Products
          </button>
          <button 
            onClick={() => {
              const el = document.getElementById('official-box');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="hover:text-[#D41450] text-[#D41450] font-bold transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer flex items-center gap-1 bg-[#D41450]/10 px-2.5 rounded-full"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D99A24]" />
            <span>3D Soap Box</span>
          </button>
          <button 
            onClick={() => handleNavClick('products', 'soaps')}
            className="hover:text-[#D41450] transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
          >
            Bathing Soaps
          </button>
          <button 
            onClick={() => handleNavClick('ingredients')}
            className="hover:text-[#D41450] transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
          >
            Ingredients
          </button>
          <button 
            onClick={() => handleNavClick('products', 'oils')}
            className="hover:text-[#D41450] transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
          >
            Essential Oils
          </button>
          <button 
            onClick={() => handleNavClick('products', 'laundry')}
            className="hover:text-[#D41450] transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
          >
            Eco Laundry
          </button>
          <button 
            onClick={() => handleNavClick('story')}
            className="hover:text-[#D41450] transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
          >
            Brand Story
          </button>
          <button 
            onClick={() => handleNavClick('contact')}
            className="hover:text-[#D41450] transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
          >
            Tenkasi Store
          </button>
        </nav>

        {/* Zone 3: Primary Action & Quick Connect */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="tel:7558828671"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-stone-800 hover:text-[#D41450] border border-[#D99A24]/40 rounded-lg hover:border-[#D41450] transition-all whitespace-nowrap shrink-0 bg-[#FFFDF9]"
            title="Call AKMM Classic"
          >
            <Phone className="w-3.5 h-3.5 text-[#D99A24]" />
            <span>7558828671</span>
          </a>

          <button
            onClick={onOpenCart}
            aria-label="Open Shopping Cart"
            className="relative p-2.5 bg-gradient-to-r from-[#D41450] to-[#D99A24] hover:opacity-95 text-white rounded-lg transition-all shadow-md flex items-center justify-center shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5 text-[#FFD36A]" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-[#FFD36A] text-stone-950 font-bold text-[11px] w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-scale border border-[#D99A24]">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-stone-700 hover:text-[#D41450] focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-md border-b-2 border-[#D99A24]/40 px-6 py-4 space-y-3 animate-fadeIn shadow-lg">
          <div className="flex flex-col space-y-2 text-base font-medium text-stone-800">
            <button
              onClick={() => handleNavClick('products', 'all')}
              className="text-left py-2 hover:text-[#D41450] font-semibold"
            >
              All Creations
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                const el = document.getElementById('official-box');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-left py-2 text-[#D41450] font-bold flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#D99A24]" />
              <span>Official 3D Soap Box</span>
            </button>
            <button
              onClick={() => handleNavClick('products', 'soaps')}
              className="text-left py-2 hover:text-[#D41450]"
            >
              Artisanal Bathing Soaps
            </button>
            <button
              onClick={() => handleNavClick('ingredients')}
              className="text-left py-2 hover:text-[#D41450]"
            >
              Pure Organic Ingredients
            </button>
            <button
              onClick={() => handleNavClick('products', 'oils')}
              className="text-left py-2 hover:text-[#D41450]"
            >
              Pure Essential Oils
            </button>
            <button
              onClick={() => handleNavClick('products', 'laundry')}
              className="text-left py-2 hover:text-[#D41450]"
            >
              Botanical Laundry Care
            </button>
            <button
              onClick={() => handleNavClick('story')}
              className="text-left py-2 hover:text-[#D41450]"
            >
              Our Tenkasi Heritage
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className="text-left py-2 hover:text-[#D41450]"
            >
              Visit Store (Opp. RK Mahal)
            </button>
          </div>
          <div className="pt-3 border-t border-stone-200 flex flex-col gap-2">
            <a
              href="tel:7558828671"
              className="flex items-center justify-center gap-2 py-2 px-4 bg-gradient-to-r from-[#D41450] to-[#D99A24] text-white font-bold text-sm rounded-xl shadow-xs"
            >
              <Phone className="w-4 h-4 text-[#FFD36A]" />
              Call 7558828671
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
