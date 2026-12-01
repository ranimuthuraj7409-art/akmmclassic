import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductGallery } from './components/ProductGallery';
import { ProductModal } from './components/ProductModal';
import { ScentFinderQuiz } from './components/ScentFinderQuiz';
import { BrandStory } from './components/BrandStory';
import { ContactSection } from './components/ContactSection';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { Footer } from './components/Footer';
import { ThreeBackground } from './components/ThreeBackground';
import { SoapBoxShowcase } from './components/SoapBoxShowcase';
import { IngredientsShowcase } from './components/IngredientsShowcase';
import { PRODUCTS } from './data/products';
import { Product, ProductCategory, CartItem } from './types';
import { MessageCircle, Check, Sparkles } from 'lucide-react';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    // Initial friendly demo state with the signature 150g soap box
    return [
      {
        product: PRODUCTS[0],
        quantity: 1,
        selectedVariant: '150g',
      },
    ];
  });

  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProductForModal, setSelectedProductForModal] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isScentFinderOpen, setIsScentFinderOpen] = useState(false);
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [appliedPromoCode, setAppliedPromoCode] = useState('');
  
  // Toast notification state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  const handleAddToCart = (product: Product, quantity = 1, variantId?: string) => {
    let itemProduct = product;
    if (variantId && product.variants) {
      const v = product.variants.find((vr) => vr.id === variantId);
      if (v) {
        itemProduct = {
          ...product,
          id: `${product.id}-${v.id}`,
          name: `${product.name} (${v.label})`,
          price: v.price,
          originalPrice: v.originalPrice,
          weightOrVolume: v.weight,
        };
      }
    }

    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === itemProduct.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === itemProduct.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product: itemProduct, quantity, selectedVariant: variantId }];
    });
    showToast(`Added ${quantity > 1 ? `${quantity}x ` : ''}${itemProduct.name} to your bag`);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    showToast('Item removed from bag');
  };

  const handleProceedToCheckout = (discount: number, promo: string) => {
    setAppliedDiscount(discount);
    setAppliedPromoCode(promo);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderSuccess = () => {
    setCart([]);
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF9] text-stone-900 font-sans-clean antialiased selection:bg-[#D41450] selection:text-white">
      
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 left-6 z-50 bg-white text-stone-900 px-5 py-3.5 rounded-2xl shadow-2xl border-2 border-[#D99A24] flex items-center gap-3 animate-fadeIn text-xs font-semibold">
          <div className="w-6 h-6 rounded-full bg-gradient-to-r from-[#D41450] to-[#D99A24] flex items-center justify-center text-[#FFD36A] shadow-xs">
            <Check className="w-3.5 h-3.5" />
          </div>
          <span>{toastMessage}</span>
          <button
            onClick={() => setIsCartOpen(true)}
            className="ml-2 text-[#D41450] hover:text-[#D99A24] font-bold underline"
          >
            View Bag
          </button>
        </div>
      )}

      {/* Ambient 3D Gold & Ruby Particle Field */}
      <ThreeBackground />

      {/* Top Navigation */}
      <Header
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          const elem = document.getElementById('products');
          if (elem) elem.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          onExploreClick={() => {
            const elem = document.getElementById('products');
            if (elem) elem.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenScentFinder={() => setIsScentFinderOpen(true)}
        />

        {/* Official 3D Box Packaging Studio & Blueprint Showcase */}
        <SoapBoxShowcase
          flagshipProduct={PRODUCTS[0]}
          onAddToCart={(p, qty, variantId) => handleAddToCart(p, qty, variantId)}
          onOpenQuickView={(p) => setSelectedProductForModal(p)}
        />

        {/* Interactive Product Catalog & Gallery */}
        <ProductGallery
          products={PRODUCTS}
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => setSelectedCategory(cat)}
          searchQuery={searchQuery}
          onSearchChange={(q) => setSearchQuery(q)}
          onQuickView={(p) => setSelectedProductForModal(p)}
          onAddToCart={(p) => handleAddToCart(p, 1)}
        />

        {/* Pure Organic Ingredients Showcase */}
        <IngredientsShowcase
          onSelectIngredient={(keyword) => {
            setSelectedCategory('all');
            setSearchQuery(keyword);
            const elem = document.getElementById('products');
            if (elem) elem.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Brand Odyssey & Tenkasi Story */}
        <BrandStory />

        {/* Flagship Store & Workshop Contact Details */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          const elem = document.getElementById('products');
          if (elem) elem.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Modals & Drawers */}
      <ProductModal
        product={selectedProductForModal}
        onClose={() => setSelectedProductForModal(null)}
        onAddToCart={handleAddToCart}
      />

      <ScentFinderQuiz
        products={PRODUCTS}
        isOpen={isScentFinderOpen}
        onClose={() => setIsScentFinderOpen(false)}
        onQuickView={(p) => setSelectedProductForModal(p)}
        onAddToCart={(p) => handleAddToCart(p, 1)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        discountAmount={appliedDiscount}
        promoCode={appliedPromoCode}
        onOrderSuccess={handleOrderSuccess}
      />

      {/* Floating Instant WhatsApp Button */}
      <a
        href="https://wa.me/917558828671?text=Hello%20AKMM%20Classic!%20I%20would%20like%20to%20order%20handcrafted%20soaps%20and%20essential%20oils."
        target="_blank"
        rel="noreferrer"
        aria-label="Contact AKMM Classic on WhatsApp"
        className="fixed bottom-6 right-6 z-40 p-3.5 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-full shadow-2xl hover:scale-105 transition-all flex items-center justify-center group ring-2 ring-white/60"
        title="Direct WhatsApp with Tenkasi Team: 7558828671"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out text-xs font-semibold pl-0 group-hover:pl-2">
          Chat / Order: 7558828671
        </span>
      </a>

    </div>
  );
}
