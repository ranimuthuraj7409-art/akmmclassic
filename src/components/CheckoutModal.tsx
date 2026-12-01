import React, { useState } from 'react';
import { X, CheckCircle, ShieldCheck, MapPin, Phone, Truck, ArrowRight, MessageCircle, CreditCard, Banknote } from 'lucide-react';
import { CartItem, OrderDetails } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  discountAmount: number;
  promoCode: string;
  onOrderSuccess: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cart,
  discountAmount,
  promoCode,
  onOrderSuccess,
}) => {
  const [formData, setFormData] = useState<OrderDetails>({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: 'Tenkasi',
    state: 'Tamil Nadu',
    pincode: '',
    paymentMethod: 'cod',
    notes: '',
  });

  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shippingAmount = subtotal >= 500 ? 0 : 49;
  const total = subtotal - discountAmount + shippingAmount;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const generatedId = `AKMM-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrderId(generatedId);
      setIsSubmitting(false);
      setOrderConfirmed(true);
      onOrderSuccess();
    }, 800);
  };

  const generateOrderWhatsAppText = () => {
    let text = `*NEW ORDER CONFIRMATION: ${orderId || 'AKMM-ORDER'}*\n`;
    text += `Customer: ${formData.fullName}\n`;
    text += `Phone: ${formData.phone}\n`;
    text += `Address: ${formData.address}, ${formData.city}, ${formData.state} - ${formData.pincode}\n`;
    text += `Payment: ${formData.paymentMethod.toUpperCase()}\n\n`;
    text += `*ITEMS:*\n`;
    cart.forEach((item, idx) => {
      text += `${idx + 1}. ${item.product.name} (${item.product.weightOrVolume}) x ${item.quantity} = ₹${item.product.price * item.quantity}\n`;
    });
    text += `\n*TOTAL PAYABLE:* ₹${total}\n`;
    if (formData.notes) text += `Notes: ${formData.notes}\n`;
    text += `\nPlease confirm shipment from Tenkasi workshop.`;
    return encodeURIComponent(text);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div 
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#D99A24]/40 overflow-hidden my-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#D41450] via-[#D99A24] to-[#D41450] text-white p-5 flex items-center justify-between shadow-sm">
          <div>
            <h3 className="font-cinzel text-lg font-bold">
              {orderConfirmed ? 'Order Successfully Placed' : 'Complete Your Order'}
            </h3>
            <p className="text-xs text-[#FFD36A] font-semibold">
              Handcrafted in Tenkasi · Shipped with Royal Care
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/20 text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {orderConfirmed ? (
          /* Order Confirmation View */
          <div className="p-6 sm:p-8 space-y-6 text-center animate-fadeIn">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
              <CheckCircle className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h4 className="font-cinzel text-2xl font-bold text-stone-900">
                Vanakkam, {formData.fullName}!
              </h4>
              <p className="text-xs text-stone-600">
                Your order <strong className="font-mono text-stone-900">{orderId}</strong> has been received by our Tenkasi artisanal workshop.
              </p>
            </div>

            <div className="bg-[#FAF7F2] p-5 rounded-xl border border-[#D99A24]/30 text-left space-y-3 text-xs">
              <div className="flex justify-between border-b border-stone-200 pb-2">
                <span className="text-stone-500">Delivery Address:</span>
                <span className="font-semibold text-stone-800 text-right max-w-xs">
                  {formData.address}, {formData.city}, {formData.state} - {formData.pincode}
                </span>
              </div>
              <div className="flex justify-between border-b border-stone-200 pb-2">
                <span className="text-stone-500">Contact Mobile:</span>
                <span className="font-mono font-semibold text-stone-800">{formData.phone}</span>
              </div>
              <div className="flex justify-between border-b border-stone-200 pb-2">
                <span className="text-stone-500">Payment Selected:</span>
                <span className="uppercase font-semibold text-[#D41450]">
                  {formData.paymentMethod === 'cod' ? 'Cash on Delivery' : formData.paymentMethod === 'upi' ? 'UPI / Online' : 'WhatsApp Direct'}
                </span>
              </div>
              <div className="flex justify-between font-bold text-sm text-stone-900 pt-1">
                <span>Total Amount:</span>
                <span className="font-mono text-[#D41450]">₹{total}</span>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <a
                href={`https://wa.me/917558828671?text=${generateOrderWhatsAppText()}`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 px-4 bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold text-xs sm:text-sm rounded-lg flex items-center justify-center gap-2 shadow-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Order Confirmation to WhatsApp (+91 7558828671)</span>
              </a>

              <button
                onClick={onClose}
                className="w-full py-2.5 px-4 bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold text-xs rounded-lg transition-colors cursor-pointer"
              >
                Return to Storefront
              </button>
            </div>
          </div>
        ) : (
          /* Checkout Input Form */
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
            
            {/* Quick Order Summary Pill */}
            <div className="p-3 bg-[#FAF7F2] rounded-xl border border-stone-200 flex items-center justify-between text-xs">
              <span className="text-stone-600">
                {cart.length} creations selected
              </span>
              <span className="font-bold font-mono text-sm text-[#D41450]">
                Total: ₹{total}
              </span>
            </div>

            <div className="space-y-4">
              <h4 className="font-cinzel text-sm font-bold text-stone-900 border-b border-stone-200 pb-2">
                1. Delivery Details
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-stone-700 font-medium mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Anandha Kumar"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-lg focus:outline-none focus:border-[#D99A24]"
                  />
                </div>

                <div>
                  <label className="block text-stone-700 font-medium mb-1">
                    Phone Number (WhatsApp) *
                  </label>
                  <input
                    type="tel"
                    required
                    pattern="[0-9]{10}"
                    placeholder="10-digit mobile (e.g. 9876543210)"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-lg focus:outline-none focus:border-[#D99A24]"
                  />
                </div>
              </div>

              <div className="text-xs">
                <label className="block text-stone-700 font-medium mb-1">
                  Full Street Address & Landmark *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Door number, Street name, Near Landmark"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-lg focus:outline-none focus:border-[#D99A24]"
                />
              </div>

              <div className="grid grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="block text-stone-700 font-medium mb-1">
                    City / Town *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Tenkasi"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-lg focus:outline-none focus:border-[#D99A24]"
                  />
                </div>
                <div>
                  <label className="block text-stone-700 font-medium mb-1">
                    State *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Tamil Nadu"
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-lg focus:outline-none focus:border-[#D99A24]"
                  />
                </div>
                <div>
                  <label className="block text-stone-700 font-medium mb-1">
                    Pincode *
                  </label>
                  <input
                    type="text"
                    required
                    pattern="[0-9]{6}"
                    placeholder="6 digits"
                    value={formData.pincode}
                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-lg focus:outline-none focus:border-[#D99A24]"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method Selection */}
            <div className="space-y-3">
              <h4 className="font-cinzel text-sm font-bold text-stone-900 border-b border-stone-200 pb-2">
                2. Select Payment Method
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <label
                  className={`p-3 rounded-xl border flex flex-col justify-between gap-2 cursor-pointer transition-all ${
                    formData.paymentMethod === 'cod'
                      ? 'border-[#D41450] bg-[#D41450]/5 ring-1 ring-[#D41450]'
                      : 'border-stone-200 bg-stone-50 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <Banknote className="w-5 h-5 text-[#D41450]" />
                    <input
                      type="radio"
                      name="payment"
                      checked={formData.paymentMethod === 'cod'}
                      onChange={() => setFormData({ ...formData, paymentMethod: 'cod' })}
                      className="text-[#D41450]"
                    />
                  </div>
                  <div>
                    <div className="font-bold text-stone-900">Cash on Delivery</div>
                    <div className="text-[10px] text-stone-500">Pay when order arrives</div>
                  </div>
                </label>

                <label
                  className={`p-3 rounded-xl border flex flex-col justify-between gap-2 cursor-pointer transition-all ${
                    formData.paymentMethod === 'upi'
                      ? 'border-[#D41450] bg-[#D41450]/5 ring-1 ring-[#D41450]'
                      : 'border-stone-200 bg-stone-50 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <CreditCard className="w-5 h-5 text-[#D99A24]" />
                    <input
                      type="radio"
                      name="payment"
                      checked={formData.paymentMethod === 'upi'}
                      onChange={() => setFormData({ ...formData, paymentMethod: 'upi' })}
                      className="text-[#D41450]"
                    />
                  </div>
                  <div>
                    <div className="font-bold text-stone-900">UPI / GPay / PhonePe</div>
                    <div className="text-[10px] text-stone-500">Instant UPI scanner</div>
                  </div>
                </label>

                <label
                  className={`p-3 rounded-xl border flex flex-col justify-between gap-2 cursor-pointer transition-all ${
                    formData.paymentMethod === 'whatsapp'
                      ? 'border-[#D41450] bg-[#D41450]/5 ring-1 ring-[#D41450]'
                      : 'border-stone-200 bg-stone-50 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <MessageCircle className="w-5 h-5 text-[#25D366]" />
                    <input
                      type="radio"
                      name="payment"
                      checked={formData.paymentMethod === 'whatsapp'}
                      onChange={() => setFormData({ ...formData, paymentMethod: 'whatsapp' })}
                      className="text-[#D41450]"
                    />
                  </div>
                  <div>
                    <div className="font-bold text-stone-900">WhatsApp Checkout</div>
                    <div className="text-[10px] text-stone-500">Chat with store directly</div>
                  </div>
                </label>
              </div>
            </div>

            {/* Submit CTA */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-4 bg-gradient-to-r from-[#D41450] via-[#D99A24] to-[#D41450] hover:opacity-95 text-white font-bold text-xs sm:text-sm rounded-lg shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-60"
              >
                {isSubmitting ? (
                  <span>Processing Your Royal Order...</span>
                ) : (
                  <>
                    <span>Confirm Order (Pay ₹{total})</span>
                    <ArrowRight className="w-4 h-4 text-[#FFD36A]" />
                  </>
                )}
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
