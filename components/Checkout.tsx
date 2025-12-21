import React, { useState } from 'react';
import { ArrowLeft, CreditCard, MapPin, Clock, User, Phone, Mail, MessageSquare, Check, ShoppingBag, Store, ChevronRight, Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Footer from './Footer';
import LogoImg from '../Bilder/Logo.png';

interface CheckoutProps {
  onBack: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ onBack }) => {
  const { items: cartItems, getTotalPrice, clearCart, updateQuantity, removeFromCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card'>('cash');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    street: '',
    city: '',
    zip: '',
    notes: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setOrderComplete(true);
    clearCart();
  };

  const subtotal = getTotalPrice();
  const total = subtotal;

  // Success Screen
  if (orderComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-stone-50 via-orange-50/30 to-amber-50/20">
        {/* Minimal Header */}
        <header className="bg-white/80 backdrop-blur-xl border-b border-stone-100">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <button onClick={onBack} className="flex items-center gap-3 group">
              <img src={LogoImg} alt="Manti Manufaktur" className="h-8 md:h-10 w-auto object-contain" />
              <span className="text-lg font-semibold text-stone-900 group-hover:text-orange-600 transition-colors">Manti Manufaktur</span>
            </button>
          </div>
        </header>

        <div className="flex items-center justify-center min-h-[70vh] p-6">
          <div className="relative max-w-lg w-full">
            {/* Decorative Elements */}
            <div className="absolute -top-20 -left-20 w-40 h-40 bg-gradient-to-br from-green-200 to-emerald-200 rounded-full blur-3xl opacity-50" />
            <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-br from-orange-200 to-amber-200 rounded-full blur-3xl opacity-50" />
            
            <div className="relative bg-white rounded-[2rem] p-10 md:p-14 shadow-2xl shadow-stone-200/50 text-center animate-bounce-in">
              <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-green-200">
                <Check className="w-12 h-12 text-white" strokeWidth={3} />
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">Vielen Dank!</h2>
              <p className="text-lg text-stone-600 mb-8 leading-relaxed">
                Ihre Bestellung wurde erfolgreich aufgegeben. Wir bereiten Ihr Essen mit Liebe zu.
              </p>
              
              <div className="bg-gradient-to-br from-stone-50 to-stone-100 rounded-2xl p-6 mb-8">
                <div className="flex items-center justify-center gap-3 text-stone-900">
                  <Clock className="w-6 h-6 text-orange-500" />
                  <div>
                    <p className="text-sm text-stone-500">Geschätzte Zeit</p>
                    <p className="text-xl font-bold">20-30 Min.</p>
                  </div>
                </div>
              </div>
              
              <button
                onClick={onBack}
                className="w-full py-4 bg-gradient-to-r from-stone-900 to-stone-800 text-white rounded-2xl font-semibold text-lg hover:from-orange-500 hover:to-amber-500 transition-all duration-500 shadow-lg hover:shadow-orange-200 hover:scale-[1.02] active:scale-[0.98]"
              >
                Zurück zur Speisekarte
              </button>
            </div>
          </div>
        </div>
        
        <Footer />
        
        <style>{`
          @keyframes bounce-in {
            0% { opacity: 0; transform: scale(0.3) translateY(50px); }
            50% { transform: scale(1.02) translateY(-10px); }
            70% { transform: scale(0.98) translateY(5px); }
            100% { opacity: 1; transform: scale(1) translateY(0); }
          }
          .animate-bounce-in { animation: bounce-in 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
        `}</style>
      </div>
    );
  }

  // Empty Cart Screen
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-stone-50 via-orange-50/30 to-amber-50/20">
        <header className="bg-white/80 backdrop-blur-xl border-b border-stone-100">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <button onClick={onBack} className="flex items-center gap-3 group">
              <img src={LogoImg} alt="Manti Manufaktur" className="h-8 md:h-10 w-auto object-contain" />
              <span className="text-lg font-semibold text-stone-900 group-hover:text-orange-600 transition-colors">Manti Manufaktur</span>
            </button>
          </div>
        </header>

        <div className="flex items-center justify-center min-h-[70vh] p-6">
          <div className="text-center">
            <div className="w-28 h-28 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <ShoppingBag className="w-14 h-14 text-stone-300" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-stone-900 mb-4">Ihr Warenkorb ist leer</h2>
            <p className="text-stone-500 mb-8 max-w-md mx-auto">
              Entdecken Sie unsere köstlichen Manti und andere Spezialitäten aus der türkischen Küche.
            </p>
            <button
              onClick={onBack}
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-stone-900 to-stone-800 text-white rounded-2xl font-semibold hover:from-orange-500 hover:to-amber-500 transition-all duration-500 shadow-lg"
            >
              Zur Speisekarte
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-stone-50/80 backdrop-blur-md border-b border-stone-200/60">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
          <div className="flex items-center justify-between">
            <button onClick={onBack} className="flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-lg bg-white border border-stone-200 group-hover:border-stone-300 flex items-center justify-center transition-all shadow-sm">
                <ArrowLeft className="w-4 h-4 text-stone-600" />
              </div>
              <span className="text-sm font-medium text-stone-600 hidden sm:block">Zurück zur Speisekarte</span>
            </button>
            
            <a href="#" className="flex items-center gap-3">
              <img src={LogoImg} alt="Manti Manufaktur" className="h-8 md:h-10 w-auto object-contain" />
              <span className="text-base font-semibold text-stone-900 hidden md:block">Manti Manufaktur</span>
            </a>
            
            <div className="flex items-center gap-2 px-3 py-1.5 bg-white border border-stone-200 rounded-lg shadow-sm">
              <ShoppingBag className="w-4 h-4 text-stone-600" />
              <span className="text-sm font-medium text-stone-700">{cartItems.length}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content - scrollable */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-8">
        <div className="grid xl:grid-cols-12 gap-6 lg:gap-12">
          
          {/* Left Column - Forms */}
          <div className="xl:col-span-7 xl:order-1 space-y-6">
            
            {/* Pickup Info Card */}
            <div className="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-stone-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-stone-100 flex items-center justify-center">
                  <Store className="w-4 h-4 text-stone-600" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-stone-900">Abholung</h2>
                  <p className="text-xs text-stone-500">Ihre Bestellung wird zur Abholung vorbereitet</p>
                </div>
              </div>
              
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-stone-500 mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium text-stone-900 text-sm">Manti Manufaktur</p>
                    <p className="text-stone-600 text-sm">Zielstraße 14, 68169 Mannheim</p>
                    <p className="text-xs text-stone-500 mt-1">Abholbereit in ca. 20-30 Min.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form Card */}
            <form onSubmit={handleSubmit} id="checkout-form" className="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-stone-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-stone-100 flex items-center justify-center">
                  <User className="w-4 h-4 text-stone-600" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-stone-900">Ihre Daten</h2>
                  <p className="text-xs text-stone-500">Wie können wir Sie erreichen?</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1.5">Vollständiger Name *</label>
                  <div className="relative group">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 group-focus-within:text-stone-600 transition-colors" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="Max Mustermann"
                      className="w-full pl-11 pr-4 py-3 rounded-lg border border-stone-200 focus:border-stone-400 focus:ring-2 focus:ring-stone-100 outline-none transition-all text-sm text-stone-900 placeholder:text-stone-400"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-600 mb-1.5">Telefon *</label>
                    <div className="relative group">
                      <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 group-focus-within:text-stone-600 transition-colors" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        placeholder="0621 12345678"
                        className="w-full pl-11 pr-4 py-3 rounded-lg border border-stone-200 focus:border-stone-400 focus:ring-2 focus:ring-stone-100 outline-none transition-all text-sm text-stone-900 placeholder:text-stone-400"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-600 mb-1.5">E-Mail</label>
                    <div className="relative group">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 group-focus-within:text-stone-600 transition-colors" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="ihre@email.de"
                        className="w-full pl-11 pr-4 py-3 rounded-lg border border-stone-200 focus:border-stone-400 focus:ring-2 focus:ring-stone-100 outline-none transition-all text-sm text-stone-900 placeholder:text-stone-400"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-1.5">Anmerkungen zur Bestellung</label>
                  <div className="relative group">
                    <MessageSquare className="absolute left-3.5 top-3 w-4 h-4 text-stone-400 group-focus-within:text-stone-600 transition-colors" />
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      rows={2}
                      placeholder="Allergien, Sonderwünsche..."
                      className="w-full pl-11 pr-4 py-3 rounded-lg border border-stone-200 focus:border-stone-400 focus:ring-2 focus:ring-stone-100 outline-none transition-all resize-none text-sm text-stone-900 placeholder:text-stone-400"
                    />
                  </div>
                </div>
              </div>
            </form>

            {/* Payment Method Card */}
            <div className="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-stone-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-stone-100 flex items-center justify-center">
                  <CreditCard className="w-4 h-4 text-stone-600" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-stone-900">Zahlungsart</h2>
                  <p className="text-xs text-stone-500">Zahlung erfolgt vor Ort bei Abholung</p>
                </div>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  { id: 'cash', icon: '💵', label: 'Bargeld', desc: 'Zahlung vor Ort' },
                  { id: 'card', icon: '💳', label: 'Kartenzahlung', desc: 'EC / Kreditkarte vor Ort' }
                ].map((method) => (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPaymentMethod(method.id as 'cash' | 'card')}
                    className={`relative p-4 rounded-xl border-2 transition-all duration-200 text-center ${
                      paymentMethod === method.id
                        ? 'border-stone-900 bg-stone-50'
                        : 'border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    {paymentMethod === method.id && (
                      <div className="absolute top-2 right-2 w-5 h-5 bg-stone-900 rounded-full flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    )}
                    <span className="text-2xl mb-2 block">{method.icon}</span>
                    <span className="font-semibold text-stone-900 text-sm block">{method.label}</span>
                    <span className="text-xs text-stone-500">{method.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="xl:col-span-5 xl:order-2">
            <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden xl:sticky xl:top-20">
              {/* Summary Header */}
              <div className="bg-stone-900 p-5 text-white">
                <div className="flex items-center gap-3">
                  <ShoppingBag className="w-5 h-5 text-stone-300" />
                  <div>
                    <h2 className="text-base font-semibold">Ihre Bestellung</h2>
                    <p className="text-stone-400 text-xs">{cartItems.length} Artikel</p>
                  </div>
                </div>
              </div>
              
              {/* Cart Items */}
              <div className="p-4 max-h-64 overflow-y-auto custom-scrollbar">
                <div className="space-y-3">
                  {cartItems.map((item, index) => (
                    <div 
                      key={item.cartItemId} 
                      className="group flex items-center gap-3 p-3 bg-stone-50 rounded-xl hover:bg-stone-100 transition-colors animate-fade-in-up"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div className="w-12 h-12 bg-stone-100 rounded-lg flex items-center justify-center shrink-0 overflow-hidden">
                        {item.image ? (
                          <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-lg">🥟</span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0 overflow-hidden">
                        <p className="font-medium text-stone-900 text-sm truncate max-w-[150px] sm:max-w-[200px]">{item.title}</p>
                        {item.veganYoghurt && (
                          <p className="text-xs text-stone-500">Veganer Joghurt</p>
                        )}
                        {item.extras && item.extras.length > 0 && (
                          <p className="text-xs text-stone-500 truncate">+ {item.extras.map(e => e.name).join(', ')}</p>
                        )}
                        <div className="flex items-center gap-1.5 mt-1.5">
                          <button 
                            onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                            className="w-5 h-5 rounded-full bg-white border border-stone-200 flex items-center justify-center hover:bg-stone-100 transition-colors"
                          >
                            <Minus className="w-2.5 h-2.5 text-stone-600" />
                          </button>
                          <span className="text-xs font-bold text-stone-900 w-5 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                            className="w-5 h-5 rounded-full bg-white border border-stone-200 flex items-center justify-center hover:bg-stone-100 transition-colors"
                          >
                            <Plus className="w-2.5 h-2.5 text-stone-600" />
                          </button>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-stone-900 text-sm">
                          {(() => {
                            const basePrice = parseFloat(item.price.replace(',', '.').replace(' €', ''));
                            const extrasPrice = item.extras?.reduce((sum, e) => sum + (e.price * e.quantity), 0) || 0;
                            return ((basePrice + extrasPrice) * item.quantity).toFixed(2).replace('.', ',');
                          })()} €
                        </p>
                        <button 
                          onClick={() => removeFromCart(item.cartItemId)}
                          className="mt-1 text-stone-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pricing */}
              <div className="p-4 border-t border-stone-100 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-stone-500">Zwischensumme</span>
                  <span className="text-stone-700">{subtotal.toFixed(2).replace('.', ',')} €</span>
                </div>

                <div className="flex justify-between pt-2 border-t border-stone-100">
                  <span className="font-semibold text-stone-900">Gesamt</span>
                  <span className="font-bold text-stone-900">{total.toFixed(2).replace('.', ',')} €</span>
                </div>
              </div>

              {/* Submit Button */}
              <div className="p-4 pt-0">
                <button
                  type="submit"
                  form="checkout-form"
                  onClick={handleSubmit}
                  disabled={isSubmitting || !formData.name || !formData.phone}
                  className="w-full py-3 bg-stone-900 text-white rounded-lg font-medium text-sm hover:bg-stone-800 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Wird verarbeitet...
                    </>
                  ) : (
                    'Jetzt bestellen'
                  )}
                </button>
                
                <div className="flex items-center justify-center gap-4 mt-3 text-stone-400">
                  <div className="flex items-center gap-1 text-xs">
                    <Clock className="w-3 h-3" />
                    <span>20-30 Min.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>

      <Footer />

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-down {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }
        .animate-slide-down { animation: slide-down 0.4s ease-out forwards; }
        .animate-fade-in-up { animation: fade-in-up 0.3s ease-out forwards; }
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: #f5f5f4; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #d6d3d1; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #a8a29e; }
      `}</style>
    </div>
  );
};

export default Checkout;
