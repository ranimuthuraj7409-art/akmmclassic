import React, { useState, useRef } from 'react';
import { Eye, Plus, Check, Star, MessageCircle, Box } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onQuickView,
  onAddToCart,
}) => {
  const [isAdded, setIsAdded] = useState(false);
  const cardRef = useRef<HTMLElement>(null);
  const [transformStyle, setTransformStyle] = useState('');

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -7;
    const rotateY = ((x - centerX) / centerX) * 7;
    setTransformStyle(`perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`);
  };

  const handleMouseLeave = () => {
    setTransformStyle('perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  };

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1400);
  };

  const whatsappOrderUrl = `https://wa.me/917558828671?text=${encodeURIComponent(
    `Hello AKMM Classic! I would like to order: ${product.name} (${product.weightOrVolume}) priced at ₹${product.price}. Please provide delivery details.`
  )}`;

  return (
    <article 
      ref={cardRef}
      onClick={() => onQuickView(product)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: transformStyle, transition: 'transform 0.15s ease-out, box-shadow 0.2s ease-out' }}
      className="group relative flex flex-col bg-white rounded-xl border border-stone-200/90 hover:border-[#D99A24]/70 transition-all duration-300 hover:shadow-2xl cursor-pointer overflow-hidden will-change-transform"
    >
      {/* Product Image Frame */}
      <div className="relative aspect-[4/3] bg-stone-100 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-500"
          referrerPolicy="no-referrer"
          loading="lazy"
        />

        {/* Optional Clean Tag */}
        {product.tag && (
          <div className="absolute top-3 left-3 bg-gradient-to-r from-[#D41450] to-[#D99A24] text-white text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded shadow-sm">
            {product.tag}
          </div>
        )}

        {/* 3D Ready Indicator */}
        <div className="absolute top-3 right-3 bg-white/90 text-stone-900 border border-[#D99A24]/40 text-[10px] font-mono tabular-nums px-2 py-0.5 rounded shadow-xs flex items-center gap-1 font-bold">
          <Box className="w-3 h-3 text-[#D41450]" />
          <span>3D</span>
        </div>

        {/* Hover Quick Actions Overlay */}
        <div className="absolute inset-0 bg-stone-950/20 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2 p-4">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="px-3 py-2 bg-white text-stone-900 rounded-lg hover:bg-[#FFFDF9] hover:text-[#D41450] border border-[#D99A24]/40 shadow-md transition-colors transform translate-y-2 group-hover:translate-y-0 duration-200 flex items-center gap-1.5 text-xs font-bold"
            title="Inspect 3D model & botanicals"
            aria-label="3D Inspect"
          >
            <Box className="w-3.5 h-3.5 text-[#D41450]" />
            <span>3D Inspect</span>
          </button>
          <a
            href={whatsappOrderUrl}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="p-2 bg-[#25D366] text-white rounded-lg hover:bg-[#20ba59] shadow-md transition-colors transform translate-y-2 group-hover:translate-y-0 duration-200"
            title="Direct WhatsApp Order"
            aria-label="Direct WhatsApp Order"
          >
            <MessageCircle className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Content Metadata */}
      <div className="flex flex-col flex-1 p-5 space-y-3">
        {/* Category & Rating */}
        <div className="flex items-center justify-between text-xs text-stone-500">
          <span className="font-bold uppercase tracking-wider text-[#D41450] text-[11px]">
            {product.categoryLabel}
          </span>
          <div className="flex items-center gap-1 text-stone-700">
            <Star className="w-3.5 h-3.5 fill-[#D99A24] text-[#D99A24]" />
            <span className="font-bold text-xs">{product.rating.toFixed(1)}</span>
            <span className="text-stone-400 text-[11px]">({product.reviewCount})</span>
          </div>
        </div>

        {/* Product Title & Tamil subtitle */}
        <div className="space-y-1">
          <h3 className="font-cinzel text-base font-bold text-stone-900 group-hover:text-[#D41450] transition-colors line-clamp-1">
            {product.name}
          </h3>
          {product.tamilName && (
            <p className="text-xs text-stone-500 font-sans line-clamp-1 italic">
              {product.tamilName}
            </p>
          )}
        </div>

        {/* Short Botanical Summary */}
        <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed flex-1 font-normal">
          {product.shortDescription}
        </p>

        {/* Key Botanical Ingredients & Aroma Notes */}
        <div className="pt-1 space-y-1.5 text-[11px] text-stone-600">
          <div className="flex items-start gap-1.5">
            <span className="text-[#D41450] font-bold shrink-0">Ingredients:</span>
            <span className="line-clamp-1 font-medium text-stone-700">
              {product.ingredients.slice(0, 3).join(' • ')}
            </span>
          </div>
          <div className="flex items-center gap-1.5 truncate text-stone-500">
            <span className="text-[#D99A24] font-semibold shrink-0">Notes:</span>
            <span className="truncate">{product.scentNotes.top.join(', ')}</span>
          </div>
        </div>

        {/* Price Baseline & Add to Cart */}
        <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold font-mono tabular-nums text-stone-900">
              ₹{product.price}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-stone-400 line-through font-mono tabular-nums">
                ₹{product.originalPrice}
              </span>
            )}
          </div>

          <button
            onClick={handleAdd}
            className={`px-3.5 py-2 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap shrink-0 shadow-sm ${
              isAdded
                ? 'bg-emerald-600 text-white'
                : 'bg-gradient-to-r from-[#D41450] to-[#D99A24] hover:opacity-95 text-white'
            }`}
          >
            {isAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5 text-[#FFD36A]" />
                <span>Add to Bag</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
