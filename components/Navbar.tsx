import React, { useState, useEffect } from 'react';
import { Menu, X, Search, ShoppingBag, Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import LogoImg from '../Bilder/Logo.png';
import { useCart } from '../context/CartContext';

// Cart Drawer Component
const CartDrawer: React.FC<{ isOpen: boolean; onClose: () => void; onCheckout?: () => void }> = ({ isOpen, onClose, onCheckout }) => {
  const { items, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();

  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100]" onClick={onClose}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fade-in" />
      
      {/* Drawer */}
      <div 
        className="absolute top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl animate-slide-in-right flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900 px-6 py-6 text-white">
          <div className="absolute top-0 left-0 w-full h-full opacity-20 overflow-hidden">
            <div className="absolute top-4 right-4 w-32 h-32 bg-orange-500 rounded-full blur-3xl" />
            <div className="absolute bottom-4 left-4 w-24 h-24 bg-orange-600 rounded-full blur-2xl" />
          </div>
          
          <div className="relative flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">Dein Warenkorb</h2>
              <p className="text-stone-400 text-sm mt-1">
                {items.length === 0 ? 'Noch leer' : `${items.length} ${items.length === 1 ? 'Artikel' : 'Artikel'}`}
              </p>
            </div>
            <button 
              onClick={onClose}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 hover:rotate-90"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Cart Content */}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center h-full">
              <div className="w-24 h-24 rounded-full bg-stone-100 flex items-center justify-center mb-6">
                <ShoppingBag className="w-10 h-10 text-stone-300" />
              </div>
              <h3 className="text-lg font-semibold text-stone-900 mb-2">Dein Warenkorb ist leer</h3>
              <p className="text-sm text-stone-500 mb-6">Füge leckere Gerichte hinzu!</p>
              <button 
                onClick={onClose}
                className="inline-flex items-center gap-2 px-6 py-3 bg-stone-900 hover:bg-orange-600 text-white rounded-full font-medium transition-all duration-300"
              >
                Zur Speisekarte
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="p-4 space-y-3">
              {items.map((item, index) => (
                <div 
                  key={item.cartItemId}
                  className="group bg-white rounded-2xl p-4 border border-stone-100 hover:border-orange-200 hover:shadow-lg transition-all duration-300 animate-fade-in-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex gap-4">
                    {/* Image placeholder or actual image */}
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-stone-100 to-stone-50 flex items-center justify-center shrink-0 overflow-hidden">
                      {item.image ? (
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-2xl">🍽️</span>
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-stone-900 truncate">{item.title}</h4>
                      {/* Show extras if any */}
                      {item.extras && item.extras.length > 0 && (
                        <p className="text-xs text-orange-600 truncate mt-0.5">
                          + {item.extras.map(e => `${e.quantity}x ${e.name}`).join(', ')}
                        </p>
                      )}
                      {item.veganYoghurt && (
                        <p className="text-xs text-green-600 mt-0.5">Veganer Joghurt</p>
                      )}
                      {item.notes && (
                        <p className="text-xs text-stone-400 truncate mt-0.5">"{item.notes}"</p>
                      )}
                      
                      <div className="flex items-center justify-between mt-2">
                        {/* Quantity controls */}
                        <div className="flex items-center gap-1 bg-stone-100 rounded-full p-0.5">
                          <button 
                            onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                            className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-white hover:shadow-sm transition-all text-stone-600"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center text-xs font-semibold text-stone-900">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                            className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-white hover:shadow-sm transition-all text-stone-600"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        
                        <span className="text-sm font-bold text-orange-600">
                          {(() => {
                            const basePrice = parseFloat(item.price.replace(',', '.').replace('€', ''));
                            const extrasPrice = item.extras?.reduce((sum, e) => sum + (e.price * e.quantity), 0) || 0;
                            return ((basePrice + extrasPrice) * item.quantity).toFixed(2).replace('.', ',');
                          })()} €
                        </span>
                      </div>
                    </div>
                    
                    {/* Delete button */}
                    <button 
                      onClick={() => removeFromCart(item.cartItemId)}
                      className="self-start w-7 h-7 flex items-center justify-center rounded-full text-stone-400 hover:text-red-500 hover:bg-red-50 transition-all"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer with total and checkout */}
        {items.length > 0 && (
          <div className="bg-white border-t border-stone-100 p-4 space-y-3">
            {/* Subtotal */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-stone-500">Zwischensumme</span>
              <span className="text-lg font-bold text-stone-900">{getTotalPrice().toFixed(2).replace('.', ',')} €</span>
            </div>
            
            <div className="flex gap-2">
              <button 
                onClick={clearCart}
                className="px-4 py-2.5 rounded-lg border border-stone-200 text-stone-500 text-sm font-medium hover:bg-stone-50 transition-all"
              >
                Leeren
              </button>
              <button 
                onClick={() => {
                  onClose();
                  onCheckout?.();
                }}
                className="flex-1 py-2.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-white text-sm font-medium transition-all flex items-center justify-center gap-2"
              >
                Zur Kasse
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            
          </div>
        )}
      </div>
      
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-in-right {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.2s ease-out forwards;
        }
        .animate-slide-in-right {
          animation: slide-in-right 0.3s cubic-bezier(0.32, 0.72, 0, 1) forwards;
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

const Navbar: React.FC<{ onCheckout?: () => void }> = ({ onCheckout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { getTotalItems, isCartOpen, setIsCartOpen } = useCart();
  const totalItems = getTotalItems();

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <nav className="fixed z-50 animate-slide-down bg-stone-50/80 opacity-0 w-full border-stone-200/60 border-b top-0 backdrop-blur-md">
        <header className="relative z-10 max-w-7xl w-full mx-auto">
          <nav className="flex md:px-6 max-w-7xl mx-auto pt-4 pr-4 pb-4 pl-4 items-center justify-between">
            <a href="#" className="relative flex items-center">
              <img src={LogoImg} alt="Manti Manufaktur" className="h-8 md:h-10 w-auto object-contain" />
              <span className="sr-only">Manti Manufaktur</span>
            </a>

            {/* Mobile: Cart + Menu buttons */}
            <div className="flex items-center gap-3 md:hidden">
              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative h-10 w-10 flex items-center justify-center rounded-full bg-white border border-stone-200 text-stone-600 shadow-sm"
              >
                <ShoppingBag className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-stone-900 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                    {totalItems}
                  </span>
                )}
              </button>
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="relative h-10 w-10 flex items-center justify-center rounded-full bg-stone-900 text-white shadow-sm"
              >
                <div className="flex flex-col items-center justify-center gap-[5px]">
                  <span className={`block h-[2px] w-4 bg-white rounded-full transition-all duration-300 ease-out ${isMobileMenuOpen ? 'rotate-45 translate-y-[7px]' : ''}`}></span>
                  <span className={`block h-[2px] w-4 bg-white rounded-full transition-all duration-300 ease-out ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
                  <span className={`block h-[2px] w-4 bg-white rounded-full transition-all duration-300 ease-out ${isMobileMenuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`}></span>
                </div>
              </button>
            </div>

            {/* Desktop Nav Links */}
            <div className="hidden items-center gap-10 md:flex md:absolute md:left-1/2 md:transform md:-translate-x-1/2">
              <a href="#" className="hover:text-stone-900 text-sm font-medium text-stone-500 transition-colors">Startseite</a>
              <a href="#menu" className="text-sm font-medium text-stone-500 hover:text-stone-900 transition-colors">Unsere Speisekarte</a>
              <a href="#" className="text-sm font-medium text-stone-500 hover:text-stone-900 transition-colors">Über uns</a>
              <a href="#" className="text-sm font-medium text-stone-500 hover:text-stone-900 transition-colors">Kontakt</a>
              <a href="#" className="text-sm font-medium text-stone-500 hover:text-stone-900 transition-colors">Shop</a>
            </div>

            {/* Right Side Actions */}
            <div className="hidden items-center gap-4 md:flex">
               <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                  <input 
                    type="text" 
                    placeholder="Suchen..." 
                    className="pl-9 pr-4 py-1.5 h-9 rounded-full bg-stone-100 border-stone-200 border text-sm text-stone-600 placeholder:text-stone-400 focus:outline-none focus:ring-1 focus:ring-stone-300 w-48 transition-all"
                  />
               </div>
               <button 
                 onClick={() => setIsCartOpen(true)}
                 className="relative p-2 text-stone-500 hover:text-stone-900 transition-colors group"
               >
                  <ShoppingBag className="w-5 h-5 group-hover:text-orange-600 transition-colors" />
                  {totalItems > 0 ? (
                    <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-orange-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-stone-50 animate-bounce-in">
                      {totalItems}
                    </span>
                  ) : (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-stone-300 rounded-full border border-white"></span>
                  )}
               </button>
            </div>
          </nav>
        </header>
      </nav>

      {/* Fullscreen Mobile Menu */}
      <div className={`fixed inset-0 z-[60] md:hidden transition-all duration-500 ${isMobileMenuOpen ? 'visible' : 'invisible'}`}>
        {/* Backdrop */}
        <div 
          className={`absolute inset-0 bg-stone-900/60 backdrop-blur-sm transition-opacity duration-500 ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setIsMobileMenuOpen(false)}
        />
        
        {/* Menu Panel */}
        <div className={`absolute inset-y-0 right-0 w-full max-w-sm bg-white shadow-2xl transition-transform duration-500 ease-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          {/* Menu Header */}
          <div className="flex items-center justify-between p-6 border-b border-stone-100">
            <div className="flex items-center gap-3">
              <img src={LogoImg} alt="Manti Manufaktur" className="w-10 h-10 object-contain" />
              <span className="font-semibold text-stone-900">Menü</span>
            </div>
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-stone-100 text-stone-600 hover:bg-stone-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          {/* Menu Links */}
          <div className="p-6 space-y-1">
            <a 
              href="#" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-between py-4 text-lg font-medium text-stone-900 border-b border-stone-100 hover:text-stone-600 transition-colors"
            >
              Startseite
              <ArrowRight className="w-5 h-5 text-stone-400" />
            </a>
            <a 
              href="#menu" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-between py-4 text-lg font-medium text-stone-900 border-b border-stone-100 hover:text-stone-600 transition-colors"
            >
              Speisekarte
              <ArrowRight className="w-5 h-5 text-stone-400" />
            </a>
            <a 
              href="#" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-between py-4 text-lg font-medium text-stone-900 border-b border-stone-100 hover:text-stone-600 transition-colors"
            >
              Über uns
              <ArrowRight className="w-5 h-5 text-stone-400" />
            </a>
            <a 
              href="#" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-between py-4 text-lg font-medium text-stone-900 border-b border-stone-100 hover:text-stone-600 transition-colors"
            >
              Kontakt
              <ArrowRight className="w-5 h-5 text-stone-400" />
            </a>
          </div>
          
          {/* Bottom Section */}
          <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-stone-100 bg-stone-50">
            <div className="relative mb-4">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input 
                type="text" 
                placeholder="Suchen..." 
                className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-stone-200 text-sm text-stone-600 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-300"
              />
            </div>
            <p className="text-xs text-stone-400 text-center">Zielstraße 14, 68169 Mannheim</p>
          </div>
        </div>
      </div>

      {/* Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} onCheckout={onCheckout} />
      
      <style>{`
        @keyframes bounce-in {
          0% { transform: scale(0); }
          50% { transform: scale(1.2); }
          100% { transform: scale(1); }
        }
        .animate-bounce-in {
          animation: bounce-in 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
      `}</style>
    </>
  );
};

export default Navbar;
