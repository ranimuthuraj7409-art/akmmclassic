import React, { useState } from 'react';
import { MapPin, Phone, MessageCircle, Clock, Send, CheckCircle, ShieldCheck, Mail } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [inquiryType, setInquiryType] = useState('retail');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setName('');
      setPhone('');
      setMessage('');
    }, 400);
  };

  return (
    <section id="contact" className="py-20 bg-[#FFFDF9] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="flex items-center justify-center gap-2 text-xs font-bold tracking-widest uppercase text-[#D41450]">
            <span>Flagship Workshop & Store</span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl font-extrabold text-stone-950 tracking-tight">
            Visit Us in Tenkasi
          </h2>
          <p className="text-sm text-stone-600 font-normal">
            Drop by our workshop opposite to RK Mahal on Vallam Main Road, or reach out directly for retail and bulk organic orders.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Contact Cards & Landmark Details (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            
            {/* Store Location Card */}
            <div className="p-6 bg-white rounded-2xl border-2 border-[#D99A24]/30 shadow-sm space-y-4">
              <div className="flex items-start gap-3">
                <div className="p-2.5 bg-[#D41450]/10 rounded-xl text-[#D41450] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-cinzel text-base font-bold text-stone-900">
                    Workshop & Retail Address
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    <strong>AKMM Classic</strong><br />
                    Vallam Main Road,<br />
                    <span className="text-[#D41450] font-semibold">Opposite to RK Mahal</span>,<br />
                    Tenkasi, Tamil Nadu, India
                  </p>
                </div>
              </div>

              {/* Direct Call & WhatsApp buttons */}
              <div className="pt-2 border-t border-stone-100 flex flex-col sm:flex-row gap-2">
                <a
                  href="tel:7558828671"
                  className="flex-1 py-2.5 px-3 bg-gradient-to-r from-[#D41450] to-[#D99A24] text-white font-bold text-xs rounded-lg flex items-center justify-center gap-2 shadow-xs transition-opacity hover:opacity-95"
                >
                  <Phone className="w-4 h-4 text-[#FFD36A]" />
                  <span>Call 7558828671</span>
                </a>
                <a
                  href="https://wa.me/917558828671?text=Hello%20AKMM%20Classic!%20I%20have%20an%20inquiry%20regarding%20your%20organic%20soaps%20and%20essential%20oils."
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-2.5 px-3 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs rounded-lg flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Chat</span>
                </a>
              </div>
            </div>

            {/* Operating Hours Card */}
            <div className="p-6 bg-white rounded-2xl border border-stone-200/90 shadow-sm space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-[#D99A24]/10 rounded-xl text-[#D99A24] shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-cinzel text-sm font-bold text-stone-900">
                    Store & Dispatch Hours
                  </h4>
                  <p className="text-xs text-stone-500 font-medium">
                    Open all 7 days for orders and collections
                  </p>
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-stone-600 pt-2 border-t border-stone-100">
                <div className="flex justify-between">
                  <span>Monday – Saturday:</span>
                  <span className="font-mono font-bold text-stone-900">9:00 AM – 8:30 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday:</span>
                  <span className="font-mono font-bold text-stone-900">10:00 AM – 6:00 PM</span>
                </div>
              </div>
            </div>

            {/* Map Landmark Visualizer (Light Theme Blend Card) */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-[#FFF5F7] via-[#FFFDF5] to-[#FFF9EE] border-2 border-[#D99A24]/40 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#D41450]">
                  Tenkasi Landmark Guide
                </span>
                <span className="text-[10px] text-stone-500 font-medium">Vallam Road Corridor</span>
              </div>
              <div className="p-3 bg-white/95 rounded-xl border border-[#D99A24]/30 space-y-2 text-xs shadow-xs">
                <div className="flex items-center gap-2 text-[#D41450] font-bold">
                  <MapPin className="w-4 h-4 text-[#D99A24]" />
                  <span>Directly Opposite to RK Mahal</span>
                </div>
                <p className="text-[11px] text-stone-600 leading-relaxed font-normal">
                  Easily accessible by auto or car along Vallam Main Road. Ample visitor parking available directly in front of our showroom.
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Direct Wholesale / Order Inquiry Form (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-stone-200/90 p-6 sm:p-8 shadow-sm">
            
            {formSubmitted ? (
              <div className="py-12 text-center space-y-4 animate-fadeIn">
                <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="font-cinzel text-xl font-bold text-stone-900">
                  Nandri! Your Message Was Received
                </h3>
                <p className="text-xs text-stone-600 max-w-sm mx-auto">
                  Our Tenkasi team will reach out to you at <strong className="font-mono">{phone || 'your phone'}</strong> within 2 hours.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="px-5 py-2.5 bg-gradient-to-r from-[#D41450] to-[#D99A24] text-white text-xs font-bold rounded-xl shadow-xs hover:opacity-95 transition-opacity"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h3 className="font-cinzel text-lg font-bold text-stone-900">
                    Send a Direct Inquiry
                  </h3>
                  <p className="text-xs text-stone-500 mt-0.5">
                    For bulk wedding hampers, hotel amenities, wholesale supply, or personalized inquiries.
                  </p>
                </div>

                {/* Inquiry Type Tabs */}
                <div className="flex items-center gap-2 p-1 bg-stone-100 rounded-lg text-xs font-medium text-stone-700">
                  <button
                    type="button"
                    onClick={() => setInquiryType('retail')}
                    className={`flex-1 py-1.5 rounded-md transition-colors ${
                      inquiryType === 'retail' ? 'bg-white text-stone-900 shadow-sm font-semibold' : 'hover:text-stone-950'
                    }`}
                  >
                    Personal Order
                  </button>
                  <button
                    type="button"
                    onClick={() => setInquiryType('wholesale')}
                    className={`flex-1 py-1.5 rounded-md transition-colors ${
                      inquiryType === 'wholesale' ? 'bg-white text-stone-900 shadow-sm font-semibold' : 'hover:text-stone-950'
                    }`}
                  >
                    Wholesale / Retail Supply
                  </button>
                  <button
                    type="button"
                    onClick={() => setInquiryType('gifting')}
                    className={`flex-1 py-1.5 rounded-md transition-colors ${
                      inquiryType === 'gifting' ? 'bg-white text-stone-900 shadow-sm font-semibold' : 'hover:text-stone-950'
                    }`}
                  >
                    Wedding & Event Hampers
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-stone-700 font-medium mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Meenakshi"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:border-[#D99A24]"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-700 font-medium mb-1">
                      Contact Phone (Mobile / WhatsApp) *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 7558828671"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:border-[#D99A24]"
                    />
                  </div>
                </div>

                <div className="text-xs">
                  <label className="block text-stone-700 font-medium mb-1">
                    Your Requirements / Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us what products or quantities you need (e.g. 50 boxes of Red Sandalwood Soap for a family celebration)..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:border-[#D99A24]"
                  />
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-[#D41450] via-[#D99A24] to-[#D41450] text-white font-bold text-xs tracking-wider uppercase rounded-xl flex items-center justify-center gap-2 shadow-md shadow-[#D41450]/20 hover:opacity-95 transition-all cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5 text-[#FFD36A]" />
                    <span>Submit Inquiry</span>
                  </button>
                </div>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
