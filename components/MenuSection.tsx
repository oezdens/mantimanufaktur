import React, { useState } from 'react';
import { ArrowRight, Flame, Clock, ShoppingCart, Utensils, Soup, UtensilsCrossed, IceCream, Leaf, Wine, Sparkles } from 'lucide-react';
import MantiImg from '../Bilder/Manti.jpg';
import Manti1 from '../Bilder/Manti2.jpg';

interface MenuItem {
  id: number;
  title: string;
  description: string;
  price: string;
  image: string;
  badge: string;
  calories: string;
  time: string;
  category: string;
}

const menuItems: MenuItem[] = [
  {
    id: 1,
    title: 'Manti nach Kars Art',
    description: 'ungefüllte Hingal Manti, mit Knoblauchjoghurt, Walnüssen, gebratene Zwiebeln und Paprika-Butter.',
    price: '13,50€',
    image: MantiImg,
    badge: 'Bestseller',
    calories: '450 kcal',
    time: '20 min',
    category: 'manti'
  },
  {
    id: 2,
    title: 'Manti nach Kayseri Art',
    description: 'Manti mit Rinderhackfüllung in Tomatenmarkbrühe gekocht und mit Joghurt serviert',
    price: '13,50€',
    image: Manti1,
    badge: 'Traditionell',
    calories: '620 kcal',
    time: '35 min',
    category: 'manti'
  },
  {
    id: 3,
    title: 'Hingal Manti nach Sinop Art',
    description: 'Manti in Dreiecksform mit Hirtenkäse gefüllt und mit Buttersauce, sowie mit Walnüssen und Petersilie serviert',
    price: '13,50€',
    image: MantiImg,
    badge: 'Klassiker',
    calories: '580 kcal',
    time: '25 min',
    category: 'manti'
  },
  {
    id: 4,
    title: 'Manti nach Kars Art',
    description: 'ungefüllte Hingal Manti, mit Knoblauchjoghurt, Walnüssen, gebratene Zwiebeln und Paprika-Butter.',
    price: '13,50€',
    image: MantiImg,
    badge: 'Bestseller',
    calories: '450 kcal',
    time: '20 min',
    category: 'manti'
  },
  {
    id: 5,
    title: 'Manti nach Kayseri Art',
    description: 'Manti mit Rinderhackfüllung in Tomatenmarkbrühe gekocht und mit Joghurt serviert',
    price: '13,50€',
    image: MantiImg,
    badge: 'Traditionell',
    calories: '620 kcal',
    time: '35 min',
    category: 'manti'
  },
  {
    id: 6,
    title: 'Hingal Manti nach Sinop Art',
    description: 'Manti in Dreiecksform mit Hirtenkäse gefüllt und mit Buttersauce, sowie mit Walnüssen und Petersilie serviert',
    price: '13,50€',
    image: MantiImg,
    badge: 'Klassiker',
    calories: '580 kcal',
    time: '25 min',
    category: 'manti'
  }
];

const categories = [
  { id: 'manti', name: 'Manti', icon: Utensils },
  { id: 'suppen', name: 'Suppen', icon: Soup },
  { id: 'beilagen', name: 'Beilagen', icon: UtensilsCrossed },
  { id: 'desserts', name: 'Desserts', icon: IceCream },
  { id: 'salate', name: 'Salate', icon: Leaf },
  { id: 'getraenke', name: 'Getränke', icon: Wine },
  { id: 'extras', name: 'Extras', icon: Sparkles },
];

const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('manti');

  return (
    <>
      {/* Filters & Toggle */}
      <section className="border-t animate-slide-up bg-white opacity-0 border-stone-200 pt-16 pb-8" style={{ animationDelay: '400ms' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col items-center justify-center text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-100 text-orange-700 mb-6">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
              </span>
              <span className="text-xs font-semibold">Frisch zubereitet</span>
            </div>
            <div className="max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-6xl font-medium tracking-tighter text-stone-400 mb-4 leading-[1.1]">
                Unsere Speisekarte
              </h2>
              <p className="text-lg text-stone-500 font-light leading-relaxed max-w-xl mx-auto">Lass dich verwöhnen und bestelle hier unsere leckeren hausgemachten Manti.</p>
            </div>
          </div>

          {/* Category Navigation - Grid on Mobile, Horizontal on Desktop */}
          <div className="mt-12 w-full">
            {/* Mobile: Grid Layout */}
            <div className="md:hidden bg-stone-100 p-2 rounded-2xl shadow-inner border border-stone-200/50">
              <div className="grid grid-cols-4 gap-1.5">
                {categories.map((cat) => {
                  const Icon = cat.icon;
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`
                        flex flex-col items-center justify-center gap-1 px-2 py-3 rounded-xl text-xs font-medium transition-all duration-300
                        ${isActive 
                          ? 'bg-white text-stone-900 shadow-sm ring-1 ring-black/5' 
                          : 'text-stone-500 hover:text-stone-900 hover:bg-stone-200/60'
                        }
                      `}
                    >
                      <Icon className={`w-5 h-5 ${isActive ? 'text-orange-600' : 'text-stone-400'}`} />
                      <span className="truncate w-full text-center">{cat.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Desktop: Horizontal Layout */}
            <div className="hidden md:block bg-stone-100 p-1.5 rounded-2xl shadow-inner border border-stone-200/50">
              <div className="flex gap-1 w-full">
                {categories.map((cat) => {
                  const Icon = cat.icon;
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`
                        flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 whitespace-nowrap
                        ${isActive 
                          ? 'bg-white text-stone-900 shadow-sm ring-1 ring-black/5' 
                          : 'text-stone-500 hover:text-stone-900 hover:bg-stone-200/60'
                        }
                      `}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? 'text-orange-600' : 'text-stone-400'}`} />
                      <span>{cat.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="bg-stone-50 pt-8 px-4 pb-12 md:px-6 md:pb-16 border-b border-stone-200" id="menu">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {menuItems.map((item, index) => (
            <div key={item.id} className="group flex flex-col gap-4 opacity-0 animate-slide-up" style={{ animationDelay: `${500 + index * 100}ms` }}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-stone-200">
                <img src={item.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={item.title} />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md">
                  <span className="text-[10px] uppercase font-semibold text-stone-800 tracking-wide">{item.badge}</span>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-base font-medium text-stone-900">{item.title}</h3>
                  <p className="line-clamp-2 text-xs text-stone-500 mt-1">{item.description}</p>
                </div>
                <span className="text-sm font-medium text-stone-900">{item.price}</span>
              </div>
              <div className="flex gap-4 border-stone-200/60 border-t mt-auto pt-2 items-center">
                <div className="flex items-center gap-1.5 text-xs text-stone-500">
                  <Flame className="w-3.5 h-3.5" /> {item.calories}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-stone-500">
                  <Clock className="w-3.5 h-3.5" /> {item.time}
                </div>
                <button className="ml-auto w-8 h-8 flex items-center justify-center rounded-full bg-stone-900 hover:bg-orange-600 text-white transition-all shadow-sm">
                  <ShoppingCart className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="animate-slide-up text-center opacity-0 mt-12" style={{ animationDelay: '800ms' }}>
          <button className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors border-b border-transparent hover:border-stone-900 pb-0.5">
            View Full Menu
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </>
  );
};

export default MenuSection;