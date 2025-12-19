import React, { useState } from 'react';
import { Menu, X, Search, ShoppingBag } from 'lucide-react';
import LogoImg from '../Bilder/Logo.png';

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed z-50 animate-slide-down bg-stone-50/80 opacity-0 w-full border-stone-200/60 border-b top-0 backdrop-blur-md">
      <header className="relative z-10 max-w-7xl w-full mx-auto">
        <nav className="flex md:px-6 max-w-7xl mx-auto pt-4 pr-4 pb-4 pl-4 items-center justify-between">
          <a href="#" className="relative flex items-center gap-3 w-[36px] md:w-[56px]">
            <img src={LogoImg} alt="Manti Manufaktur" className="absolute left-0 top-1/2 -translate-y-1/2 scale-125 md:scale-150 object-contain pointer-events-none" />
            <span className="sr-only">Manti Manufaktur</span>
          </a>

          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-white/5 md:hidden text-stone-600"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            <span className="sr-only">Open menu</span>
          </button>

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
             <button className="p-2 text-stone-500 hover:text-stone-900 transition-colors relative group">
                <ShoppingBag className="w-5 h-5 group-hover:text-orange-600 transition-colors" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-orange-500 rounded-full border border-white"></span>
             </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="mx-auto max-w-7xl px-4 md:hidden pb-4">
            <div className="space-y-1 rounded-xl border border-stone-200 bg-white p-3 shadow-lg">
              <a className="block rounded-lg px-3 py-2 text-sm font-medium text-stone-600 hover:bg-stone-50" href="#">Startseite</a>
              <a className="block rounded-lg px-3 py-2 text-sm font-medium text-stone-600 hover:bg-stone-50" href="#menu">Unsere Speisekarte</a>
              <a className="block rounded-lg px-3 py-2 text-sm font-medium text-stone-600 hover:bg-stone-50" href="#">Über uns</a>
              <a className="block rounded-lg px-3 py-2 text-sm font-medium text-stone-600 hover:bg-stone-50" href="#">Kontakt</a>
              <a className="block rounded-lg px-3 py-2 text-sm font-medium text-stone-600 hover:bg-stone-50" href="#">Shop</a>
              <div className="my-2 h-px w-full bg-stone-100"></div>
              
              {/* Mobile Search */}
              <div className="px-3 py-2">
                 <div className="relative">
                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                   <input 
                     type="text" 
                     placeholder="Suchen..." 
                     className="w-full pl-9 pr-4 py-2 rounded-lg bg-stone-50 border-stone-200 border text-sm text-stone-600 placeholder:text-stone-400 focus:outline-none focus:ring-1 focus:ring-stone-300"
                   />
                 </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </nav>
  );
};

export default Navbar;