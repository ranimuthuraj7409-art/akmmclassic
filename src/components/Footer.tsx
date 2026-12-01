import React from 'react';
import { Phone, MapPin, Heart, ShieldCheck, Droplets, Sparkles, MessageCircle } from 'lucide-react';

interface FooterProps {
  onSelectCategory: (cat: any) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory }) => {
  const scrollTo = (id: string, cat?: string) => {
    if (cat) onSelectCategory(cat);
    const elem = document.getElementById(id);
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-b from-[#FFFDF9] via-[#FFF6F9] to-[#FAF2E4] text-stone-700 border-t-2 border-[#D99A24]/30 pt-16 pb-12 shadow-inner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main 4-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          
          {/* Brand Info (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/aistudio/WhatsApp_Image_2026-11-01_at_12.15.54_PM__1__1e372144.jpeg"
                alt="AKMM Classic Golden Lion Logo"
                className="w-12 h-12 object-contain rounded-full bg-white p-0.5 border-2 border-[#D99A24] shadow-sm"
              />
              <div>
                <span className="font-cinzel text-xl font-extrabold tracking-wider text-[#D41450]">
                  AKMM <span className="text-[#D99A24]">CLASSIC</span>
                </span>
                <p className="text-[10px] uppercase tracking-widest text-stone-500 font-semibold">
                  Pure Organic Living · Tenkasi
                </p>
              </div>
            </div>

            <p className="text-xs text-stone-600 font-normal leading-relaxed max-w-sm">
              Crafted in the pristine shadows of the Western Ghats. Bringing ancestral Tamil botanical purity to everyday bathing, laundry, and aromatherapy rituals.
            </p>

            <div className="pt-1 flex items-center gap-3 text-xs font-semibold text-[#D41450]">
              <span>Tamil Nadu Heritage</span>
              <span aria-hidden="true" className="text-[#D99A24]">·</span>
              <span>100% Organic</span>
              <span aria-hidden="true" className="text-[#D99A24]">·</span>
              <span>Cruelty Free</span>
            </div>
          </div>

          {/* Catalog Links (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-cinzel text-xs font-bold uppercase tracking-wider text-[#D41450]">
              Organic Collections
            </h4>
            <ul className="space-y-2 text-xs text-stone-600">
              <li>
                <button
                  onClick={() => scrollTo('products', 'soaps')}
                  className="hover:text-[#D41450] transition-colors cursor-pointer"
                >
                  Artisanal Cold Process Soaps
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('products', 'oils')}
                  className="hover:text-[#D41450] transition-colors cursor-pointer"
                >
                  Steam-Distilled Essential Oils
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('products', 'laundry')}
                  className="hover:text-[#D41450] transition-colors cursor-pointer"
                >
                  Botanical Eco Laundry Wash
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('products', 'gift-sets')}
                  className="hover:text-[#D41450] transition-colors cursor-pointer"
                >
                  Royal Heritage Gift Hampers
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('products', 'all')}
                  className="hover:text-[#D41450] transition-colors cursor-pointer"
                >
                  View All Creations
                </button>
              </li>
            </ul>
          </div>

          {/* Brand & Craft Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-cinzel text-xs font-bold uppercase tracking-wider text-[#D41450]">
              Our Craft
            </h4>
            <ul className="space-y-2 text-xs text-stone-600">
              <li>
                <button
                  onClick={() => scrollTo('ingredients')}
                  className="hover:text-[#D41450] transition-colors cursor-pointer"
                >
                  Pure Botanical Ingredients
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('story')}
                  className="hover:text-[#D41450] transition-colors cursor-pointer"
                >
                  45-Day Slow Curing
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('story')}
                  className="hover:text-[#D41450] transition-colors cursor-pointer"
                >
                  Western Ghats Foraging
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('story')}
                  className="hover:text-[#D41450] transition-colors cursor-pointer"
                >
                  Alembic Distillation
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('story')}
                  className="hover:text-[#D41450] transition-colors cursor-pointer"
                >
                  Golden Lion Legacy
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-cinzel text-xs font-bold uppercase tracking-wider text-[#D41450]">
              Tenkasi Workshop & Orders
            </h4>
            <div className="space-y-2.5 text-xs text-stone-600">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D99A24] shrink-0 mt-0.5" />
                <span className="leading-snug">
                  Vallam Main Road, Opposite to RK Mahal, Tenkasi, Tamil Nadu
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D99A24] shrink-0" />
                <a href="tel:7558828671" className="hover:text-[#D41450] font-mono font-bold text-stone-900">
                  +91 7558828671
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                <a
                  href="https://wa.me/917558828671?text=Hello%20AKMM%20Classic!"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#25D366] font-medium"
                >
                  WhatsApp Direct Orders (7558828671)
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-stone-200/90 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500 font-medium">
          <div>
            © {new Date().getFullYear()} AKMM Classic. Handcrafted in Tenkasi, Tamil Nadu.
          </div>
          <div className="flex items-center gap-3 text-stone-600">
            <span>Natural Bathing Soaps</span>
            <span aria-hidden="true" className="text-[#D99A24]">·</span>
            <span>Eco Laundry</span>
            <span aria-hidden="true" className="text-[#D99A24]">·</span>
            <span>Essential Oils</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
