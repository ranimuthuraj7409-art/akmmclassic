import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, ShieldCheck, Tag, Check, MessageCircle } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onProceedToCheckout: (appliedDiscount: number, discountCode: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 500;
  const isFreeShipping = subtotal >= freeShippingThreshold;
  const shippingAmount = cart.length === 0 ? 0 : isFreeShipping ? 0 : 49;
  const discountAmount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discountAmount + shippingAmount;

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'AKMMGOLD') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoError('Invalid coupon. Try "AKMMGOLD" for 10% royal discount.');
    }
  };

  const generateWhatsAppOrderText = () => {
    let text = `Hello AKMM Classic! I would like to place an order from your website:\n\n`;
    cart.forEach((item, index) => {
      text += `${index + 1}. ${item.product.name} (${item.product.weightOrVolume}) x ${item.quantity} = ₹${item.product.price * item.quantity}\n`;
    });
    text += `\nSubtotal: ₹${subtotal}`;
    if (discountAmount > 0) text += `\nPromo Discount (AKMMGOLD): -₹${discountAmount}`;
    text += `\nDelivery: ${shippingAmount === 0 ? 'FREE' : `₹${shippingAmount}`}`;
    text += `\nTotal Payable: ₹${total}`;
    text += `\n\nPlease confirm availability and provide bank/UPI details or Cash on Delivery options.`;
    return encodeURIComponent(text);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-stone-950/60 backdrop-blur-sm flex justify-end animate-fadeIn">
      <div 
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between overflow-hidden border-l border-[#D99A24]/30"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="p-5 border-b border-stone-200 bg-[#FFFDF9] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-gradient-to-r from-[#D41450] to-[#D99A24] text-white rounded-lg shadow-xs">
              <ShoppingBag className="w-5 h-5 text-[#FFD36A]" />
            </div>
            <div>
              <h3 className="font-cinzel text-lg font-bold text-stone-900 leading-none">
                Your Shopping Bag
              </h3>
              <p className="text-xs text-stone-500 mt-1 font-medium">
                {cart.length} {cart.length === 1 ? 'creation' : 'creations'} selected
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-stone-800 rounded-full hover:bg-stone-200/50 transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Meter */}
        <div className="p-4 bg-stone-50 border-b border-stone-200 space-y-1.5 text-xs">
          <div className="flex items-center justify-between font-medium">
            <span className="text-stone-700">
              {isFreeShipping ? (
                <span className="text-emerald-700 font-semibold flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Free Shipping unlocked across India!
                </span>
              ) : (
                <span>
                  Add <strong className="font-mono text-stone-900">₹{freeShippingThreshold - subtotal}</strong> more for Free Shipping
                </span>
              )}
            </span>
            <span className="text-stone-400 font-mono text-[11px]">Threshold ₹500</span>
          </div>
          <div className="w-full h-1.5 bg-stone-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#D99A24] via-[#FFD36A] to-[#D41450] transition-all duration-300"
              style={{ width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%` }}
            />
          </div>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-[#FFF5F8] to-[#FFFDF9] border border-[#D99A24]/40 flex items-center justify-center text-[#D41450]">
                <ShoppingBag className="w-8 h-8 opacity-70" />
              </div>
              <h4 className="font-cinzel text-base font-bold text-stone-800">
                Your Bag is Currently Empty
              </h4>
              <p className="text-xs text-stone-500 max-w-xs mx-auto">
                Explore our handcrafted soaps, organic laundry wash, and pure essential oils from Tenkasi.
              </p>
              <button
                onClick={onClose}
                className="px-5 py-2.5 bg-gradient-to-r from-[#D41450] to-[#D99A24] text-white text-xs font-bold rounded-xl shadow-xs hover:opacity-95 transition-opacity"
              >
                Browse Collections
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.product.id}
                className="flex items-center gap-3 p-3 bg-[#FAF7F2] rounded-xl border border-stone-200/80"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-16 h-16 object-cover rounded-lg border border-stone-200 shrink-0"
                />

                <div className="flex-1 min-w-0 space-y-1">
                  <h4 className="font-cinzel text-xs font-bold text-stone-900 truncate">
                    {item.product.name}
                  </h4>
                  <p className="text-[11px] text-stone-500 font-mono">
                    {item.product.weightOrVolume} · ₹{item.product.price}
                  </p>

                  {/* Quantity Stepper & Removal */}
                  <div className="flex items-center gap-3 pt-1">
                    <div className="flex items-center border border-stone-300 rounded bg-white">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                        className="px-2 py-0.5 text-stone-600 hover:text-stone-950 text-xs cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center text-xs font-mono font-bold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                        className="px-2 py-0.5 text-stone-600 hover:text-stone-950 text-xs cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.product.id)}
                      className="text-stone-400 hover:text-rose-600 p-1"
                      title="Remove item"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="font-mono text-sm font-bold text-stone-950">
                    ₹{item.product.price * item.quantity}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer & Order Calculations */}
        {cart.length > 0 && (
          <div className="p-5 bg-[#FAF7F2] border-t border-stone-200 space-y-4">
            
            {/* Promo Code Input */}
            <div className="space-y-1">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400" />
                  <input
                    type="text"
                    placeholder="Coupon (e.g. AKMMGOLD)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    disabled={promoApplied}
                    className="w-full pl-8 pr-3 py-1.5 bg-white text-xs text-stone-900 uppercase font-mono rounded-lg border border-stone-300 focus:outline-none focus:border-[#D99A24]"
                  />
                </div>
                <button
                  onClick={handleApplyPromo}
                  disabled={promoApplied || !promoCode}
                  className="px-4 py-1.5 bg-gradient-to-r from-[#D41450] to-[#D99A24] text-white text-xs font-bold rounded-lg hover:opacity-95 disabled:opacity-50 transition-all cursor-pointer shadow-xs"
                >
                  {promoApplied ? 'Applied' : 'Apply'}
                </button>
              </div>
              {promoApplied && (
                <p className="text-[11px] text-emerald-700 font-medium">
                  ✦ Royal 10% discount applied!
                </p>
              )}
              {promoError && (
                <p className="text-[11px] text-rose-600">
                  {promoError}
                </p>
              )}
            </div>

            {/* Price Breakdown */}
            <div className="space-y-1.5 text-xs text-stone-600 border-t border-stone-200 pt-3">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono font-medium text-stone-900">₹{subtotal}</span>
              </div>
              {promoApplied && (
                <div className="flex justify-between text-emerald-700">
                  <span>Royal Discount (10%)</span>
                  <span className="font-mono">-₹{discountAmount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>All-India Shipping</span>
                <span className="font-mono">
                  {shippingAmount === 0 ? (
                    <span className="text-emerald-700 font-semibold uppercase text-[11px]">Free</span>
                  ) : (
                    `₹${shippingAmount}`
                  )}
                </span>
              </div>
              <div className="flex justify-between text-sm font-bold text-stone-950 pt-2 border-t border-stone-200">
                <span>Total Payable</span>
                <span className="font-mono text-base text-[#D41450] font-extrabold">₹{total}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-1">
              <button
                onClick={() => onProceedToCheckout(discountAmount, promoApplied ? 'AKMMGOLD' : '')}
                className="w-full py-3.5 px-4 bg-gradient-to-r from-[#D41450] via-[#D99A24] to-[#D41450] hover:opacity-95 text-white font-bold text-xs sm:text-sm rounded-lg shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4 text-[#FFD36A]" />
              </button>

              <a
                href={`https://wa.me/917558828671?text=${generateWhatsAppOrderText()}`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 px-4 bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold text-xs rounded-lg flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Instant Order via WhatsApp (+91 7558828671)</span>
              </a>
            </div>

            <div className="flex items-center justify-center gap-2 text-[10px] text-stone-500 pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Cash on Delivery & Secure Online UPI Available</span>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
