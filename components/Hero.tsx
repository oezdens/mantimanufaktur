import React, { useState, useEffect } from 'react';
import { Plus, Star, ShoppingCart, X, Check, Minus, MessageSquare, CheckCircle2 } from 'lucide-react';
import TestImg from '../Bilder/Test1.png';
import { useCart, CartExtra } from '../context/CartContext';

// Manti Extras Data
const mantiExtras = [
  { id: 'hirtenkaese', name: 'Hirtenkäse', price: 1.50, info: 'Cremiger Hirtenkäse' },
  { id: 'kichererbsen', name: 'Kichererbsen', price: 1.50, info: 'Geröstete Kichererbsen' },
  { id: 'petersilie', name: 'Petersilie', price: 1.00, info: 'Frische Petersilie' },
  { id: 'walnuesse', name: 'Walnüsse', price: 1.50, info: 'Gehackte Walnüsse' },
  { id: 'jalapenos', name: 'Jalapeños', price: 1.50, info: 'Scharfe Jalapeños' },
  { id: 'pastirma', name: 'Pastırma', price: 2.00, info: 'Türkische Rinderschinken' },
  { id: 'sucuk', name: 'Sucuk gebraten', price: 2.00, info: 'Gebratene türkische Knoblauchwurst' },
];

// Mini version of customization modal for Hero
const HeroMantiModal: React.FC<{ 
  onClose: () => void;
  onAddToCart: (quantity: number, extras: CartExtra[], notes: string, veganYoghurt: boolean) => void;
}> = ({ onClose, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);
  const [extras, setExtras] = useState<Record<string, number>>({});
  const [notes, setNotes] = useState('');
  const [veganYoghurt, setVeganYoghurt] = useState(false);

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const updateExtra = (extraId: string, change: number) => {
    setExtras(prev => {
      const current = prev[extraId] || 0;
      const newValue = Math.max(0, Math.min(10, current + change));
      if (newValue === 0) {
        const { [extraId]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [extraId]: newValue };
    });
  };

  const getExtrasTotal = () => {
    return Object.entries(extras).reduce((total, [id, qty]) => {
      const extra = mantiExtras.find(e => e.id === id);
      return total + (extra?.price || 0) * qty;
    }, 0);
  };

  const basePrice = 13.50;
  const totalPrice = (basePrice + getExtrasTotal()) * quantity;

  const handleSubmit = () => {
    const selectedExtras: CartExtra[] = Object.entries(extras)
      .filter(([_, qty]) => qty > 0)
      .map(([id, qty]) => {
        const extra = mantiExtras.find(e => e.id === id)!;
        return { name: extra.name, price: extra.price, quantity: qty };
      });
    
    onAddToCart(quantity, selectedExtras, notes, veganYoghurt);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in" />
      
      <div 
        className="relative bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl animate-modal-pop flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start gap-4 p-5 border-b border-stone-100">
          <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-stone-100">
            <img src={TestImg} alt="Manti Classic" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-lg font-bold text-stone-900">Manti Classic</h2>
            <p className="text-sm text-stone-500 mt-1 line-clamp-2">Manti mit Rinderhackfüllung in Joghurtsauce und mit Tomatenmark und Paprikabutter serviert</p>
            <div className="flex items-center gap-4 mt-3">
              <div className="flex items-center gap-2 bg-stone-100 rounded-full p-1">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-white transition-all text-stone-600"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-6 text-center text-sm font-semibold">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-white transition-all text-stone-600"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
              <span className="text-lg font-bold text-orange-600">13,50€</span>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-stone-100 hover:bg-stone-200 transition-all"
          >
            <X className="w-4 h-4 text-stone-600" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Vegan Option */}
          <div>
            <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-3">Auf Wunsch</h3>
            <button
              onClick={() => setVeganYoghurt(!veganYoghurt)}
              className={`flex items-center gap-3 w-full p-3 rounded-xl border-2 transition-all ${
                veganYoghurt 
                  ? 'border-orange-400 bg-orange-50' 
                  : 'border-stone-200 hover:border-stone-300'
              }`}
            >
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                veganYoghurt ? 'border-orange-500 bg-orange-500' : 'border-stone-300'
              }`}>
                {veganYoghurt && <Check className="w-3 h-3 text-white" />}
              </div>
              <span className="text-sm font-medium text-stone-700">Veganer Joghurt</span>
              <span className="ml-auto text-xs text-stone-400">Kostenlos</span>
            </button>
          </div>

          {/* Extras */}
          <div>
            <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-3">Extras hinzufügen</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {mantiExtras.map((extra) => {
                const qty = extras[extra.id] || 0;
                return (
                  <div 
                    key={extra.id}
                    className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
                      qty > 0 
                        ? 'border-orange-300 bg-orange-50' 
                        : 'border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <div className="flex-1 min-w-0">
                      <span className="text-sm font-medium text-stone-700 block truncate">{extra.name}</span>
                      <span className="text-xs text-orange-600 font-medium">+{extra.price.toFixed(2).replace('.', ',')} €</span>
                    </div>
                    <div className="flex items-center gap-1 bg-white rounded-full p-0.5 border border-stone-200">
                      <button 
                        onClick={() => updateExtra(extra.id, -1)}
                        className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-stone-100 transition-all text-stone-500"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-5 text-center text-xs font-semibold">{qty}</span>
                      <button 
                        onClick={() => updateExtra(extra.id, 1)}
                        className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-stone-100 transition-all text-stone-500"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Notes */}
          <div>
            <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-3">Anmerkungen</h3>
            <div className="relative">
              <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-stone-400" />
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Besondere Wünsche oder Allergiehinweise..."
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-200 text-sm resize-none h-20 focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-300"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-stone-100 bg-stone-50">
          <button
            onClick={handleSubmit}
            className="w-full py-4 bg-stone-900 hover:bg-orange-600 text-white rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-3"
          >
            <ShoppingCart className="w-5 h-5" />
            <span>In den Warenkorb</span>
            <span className="bg-white/20 px-3 py-1 rounded-lg text-sm">
              {totalPrice.toFixed(2).replace('.', ',')} €
            </span>
          </button>
        </div>
      </div>
      
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes modal-pop {
          0% { opacity: 0; transform: scale(0.9) translateY(20px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.2s ease-out forwards;
        }
        .animate-modal-pop {
          animation: modal-pop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
      `}</style>
    </div>
  );
};

// Toast notification
interface ToastData {
  item: string;
  quantity: number;
  extras?: CartExtra[];
}

const Hero: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState<ToastData | null>(null);
  const { addToCart } = useCart();

  // Auto-hide toast after 3 seconds
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const handleAddToCart = (quantity: number, extras: CartExtra[], notes: string, veganYoghurt: boolean) => {
    addToCart({
      id: 3, // Manti Classic ID
      title: 'Manti Classic',
      description: 'Manti mit Rinderhackfüllung in Joghurtsauce und mit Tomatenmark und Paprikabutter serviert',
      price: '13,50€',
      image: TestImg,
      extras: extras.length > 0 ? extras : undefined,
      notes: notes || undefined,
      veganYoghurt: veganYoghurt || undefined,
    }, quantity);
    setToast({ item: 'Manti Classic', quantity, extras: extras.length > 0 ? extras : undefined });
  };

  return (
    <main className="pt-20 px-4 pb-12 md:pt-24 md:px-6 md:pb-29" id="home">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 md:gap-16 items-center">
        {/* Left Content */}
        <div className="flex flex-col gap-6 animate-slide-up opacity-0 items-start" style={{ animationDelay: '150ms' }}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-100 text-orange-700">
            <span className="flex h-2 w-2 relative">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
               <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
            </span>
            <span className="text-xs font-semibold">Originalrezeptur</span>
          </div>

          <h1 className="md:text-7xl leading-[1.1] text-5xl font-medium text-stone-900 tracking-tighter mx-0">
            Manti Classic, <br /> 
            <span className="text-stone-400">Handgemacht nach dem Originalrezept </span>
          </h1>

          <p className="leading-relaxed text-lg font-light text-stone-500 max-w-lg">
            Manti mit Rinderhackfüllung in Joghurtsauce und mit Tomatenmark und Paprikabutter serviert. Bestelle und genieße unsere leckeren Manti.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full sm:w-auto">
            <button className="hover:bg-stone-800 transition-all flex gap-2 shadow-stone-900/10 text-sm font-medium text-white bg-stone-900 h-12 rounded-lg pr-8 pl-8 shadow-lg items-center justify-center">
              zur Speisekarte
            </button>
            <a href="#menu" className="hover:bg-stone-100 transition-all flex items-center justify-center gap-2 text-sm font-medium text-stone-600 h-12 border-stone-200 border rounded-lg pr-8 pl-8">
              Jetzt anrufen
            </a>
          </div>

          <div className="flex items-center gap-3 mt-8">
            <div className="flex gap-0.5 text-orange-500">
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
            </div>
            <span className="text-sm font-medium text-stone-500">
               <span className="text-stone-900 font-bold">4.9</span> (500+ Bewertungen)
            </span>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative opacity-0 animate-slide-up" style={{ animationDelay: '300ms' }}>
          <style>{`@keyframes spinPlate { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
          <div className="absolute inset-0 bg-gradient-to-tr from-orange-100/50 to-stone-200/50 rounded-3xl blur-3xl -z-10"></div>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-stone-900/10 border border-stone-200/50 bg-stone-200 flex items-center justify-center">
            <img 
              src={TestImg} 
              alt="Manti Classic" 
              className="w-full h-auto object-cover"
              style={{ animation: 'spinPlate 20s linear infinite' }}
            />
            
            {/* Floating UI Card */}
            <div className="flex bg-white/95 border-stone-100 border rounded-xl p-3 md:p-4 absolute right-3 bottom-3 left-3 md:right-6 md:bottom-6 md:left-6 shadow-lg backdrop-blur-sm items-center justify-between">
              <div>
                <p className="text-sm font-medium text-stone-900">Manti Classic</p>
                <p className="text-xs text-stone-500 mt-0.5 line-clamp-1">Manti mit Rinderhackfüllung in Joghurtsauce</p>
              </div>
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setShowModal(true)}
                  className="w-8 h-8 rounded-full bg-stone-900 text-white flex items-center justify-center hover:bg-orange-600 transition-colors"
                >
                  <ShoppingCart className="w-4 h-4" />
                </button>
                <span className="text-sm font-semibold">13,50€</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Customization Modal */}
      {showModal && (
        <HeroMantiModal 
          onClose={() => setShowModal(false)} 
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Toast Notification */}
      <div 
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] transition-all duration-500 ease-out ${
          toast 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <div className="flex items-center gap-4 bg-stone-900 text-white px-5 py-4 rounded-2xl shadow-2xl shadow-stone-900/30 border border-stone-700/50">
          <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm">
              {toast?.quantity}x {toast?.item}
            </p>
            <p className="text-xs text-stone-400">
              {toast?.extras && toast.extras.length > 0 
                ? `+ ${toast.extras.map(e => e.name).join(', ')}` 
                : 'Zum Warenkorb hinzugefügt'
              }
            </p>
          </div>
          <button 
            onClick={() => setToast(null)}
            className="w-8 h-8 rounded-full bg-stone-800 hover:bg-stone-700 flex items-center justify-center transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </main>
  );
};

export default Hero;