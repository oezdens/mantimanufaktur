import React from 'react';
import { Plus, Star, ShoppingCart } from 'lucide-react';
import TestImg from '../Bilder/Test1.png';

const Hero: React.FC = () => {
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
                <button className="w-8 h-8 rounded-full bg-stone-900 text-white flex items-center justify-center hover:bg-orange-600 transition-colors">
                  <ShoppingCart className="w-4 h-4" />
                </button>
                <span className="text-sm font-semibold">13,50€</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Hero;