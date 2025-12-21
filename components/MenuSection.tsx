import React, { useState, useEffect } from 'react';
import { ArrowRight, Flame, Clock, ShoppingCart, Utensils, Soup, UtensilsCrossed, IceCream, Leaf, Wine, Sparkles, Info, X, Plus, Droplets, Check, Minus, MessageSquare, CheckCircle2 } from 'lucide-react';
import MantiImg from '../Bilder/Manti.jpg';
import { useCart, CartExtra } from '../context/CartContext';

interface MenuItem {
  id: number;
  title: string;
  description: string;
  price: string;
  image?: string;
  badge?: string;
  calories?: string;
  time?: string;
  category: string;
  allergens?: string[];
  hinweis?: string;
  subCategory?: string;
}

const menuItems: MenuItem[] = [
  // MANTI
  {
    id: 1,
    title: 'Manti nach Kars Art',
    description: 'Ungefüllte Hingal Manti, mit Knoblauchjoghurt, Walnüssen, gebratene Zwiebeln und Paprika-Butter.',
    price: '13,50€',
    image: MantiImg,
    badge: 'Bestseller',
    calories: '450 kcal',
    time: '20 min',
    category: 'manti',
    allergens: ['Laktose', 'Weizen'],
    hinweis: 'Die Allergene, Inhaltsstoffe und Nährwerte können sich beim Hinzufügen oder Wechseln von Zutaten ändern.'
  },
  {
    id: 2,
    title: 'Manti nach Kayseri Art',
    description: 'Manti mit Rinderhackfüllung in Tomatenmarkbrühe gekocht und mit Joghurt serviert',
    price: '13,50€',
    image: MantiImg,
    badge: 'Traditionell',
    calories: '620 kcal',
    time: '35 min',
    category: 'manti',
    allergens: ['Laktose', 'Weizen'],
    hinweis: 'Die Allergene, Inhaltsstoffe und Nährwerte können sich beim Hinzufügen oder Wechseln von Zutaten ändern.'
  },
  {
    id: 3,
    title: 'Manti Classic',
    description: 'Manti mit Rinderhackfüllung in Joghurtsauce und mit Tomatenmark und Paprikabutter serviert',
    price: '13,50€',
    image: MantiImg,
    badge: 'Klassiker',
    calories: '580 kcal',
    time: '30 min',
    category: 'manti',
    allergens: ['Laktose', 'Weizen'],
    hinweis: 'Die Allergene, Inhaltsstoffe und Nährwerte können sich beim Hinzufügen oder Wechseln von Zutaten ändern.'
  },
  {
    id: 4,
    title: 'Hingal Manti nach Sinop Art',
    description: 'Manti in Dreiecksform mit Hirtenkäse gefüllt und mit Buttersauce, sowie mit Walnüssen und Petersilie serviert',
    price: '13,50€',
    image: MantiImg,
    badge: 'Beliebt',
    calories: '580 kcal',
    time: '25 min',
    category: 'manti',
    allergens: ['Laktose', 'Weizen', 'Nüsse'],
    hinweis: 'Die Allergene, Inhaltsstoffe und Nährwerte können sich beim Hinzufügen oder Wechseln von Zutaten ändern.'
  },
  {
    id: 5,
    title: 'Hingal Manti nach Erzurum Art',
    description: 'Manti in Dreiecksform mit Rinderhackfleischfüllung, Knoblauchjoghurt und zerlassene Butter',
    price: '13,50€',
    image: MantiImg,
    badge: 'Traditionell',
    calories: '620 kcal',
    time: '30 min',
    category: 'manti',
    allergens: ['Laktose', 'Weizen'],
    hinweis: 'Die Allergene, Inhaltsstoffe und Nährwerte können sich beim Hinzufügen oder Wechseln von Zutaten ändern.'
  },
  {
    id: 6,
    title: 'Dreierlei Manti Classic',
    description: 'Ungefüllte Manti gefärbt mit Spinat, Tomatenmark und Rotebeete, serviert mit Knoblauchjoghurt, Tomatenmark und Paprikabutter',
    price: '13,50€',
    image: MantiImg,
    badge: 'Farbenfroh',
    calories: '450 kcal',
    time: '25 min',
    category: 'manti',
    allergens: ['Laktose', 'Weizen'],
    hinweis: 'Die Allergene, Inhaltsstoffe und Nährwerte können sich beim Hinzufügen oder Wechseln von Zutaten ändern.'
  },
  {
    id: 7,
    title: 'Dreierlei Manti mit Hirtenkäse',
    description: 'Ungefüllte Manti gefärbt mit Spinat, Tomatenmark und Rotebeete, serviert mit zerlassener Butter und Hirtenkäse',
    price: '13,50€',
    image: MantiImg,
    badge: 'Neu',
    calories: '520 kcal',
    time: '25 min',
    category: 'manti',
    allergens: ['Laktose', 'Weizen'],
    hinweis: 'Die Allergene, Inhaltsstoffe und Nährwerte können sich beim Hinzufügen oder Wechseln von Zutaten ändern.'
  },
  // SUPPEN
  {
    id: 8,
    title: 'Mercimek Suppe',
    description: 'Rote Linsensuppe nach türkischer Art',
    price: '6,00€',
    image: MantiImg,
    badge: 'Hausgemacht',
    calories: '180 kcal',
    time: '10 min',
    category: 'suppen',
    allergens: ['Sellerie'],
    hinweis: 'Die Allergene, Inhaltsstoffe und Nährwerte können sich beim Hinzufügen oder Wechseln von Zutaten ändern.'
  },
  // BEILAGEN
  {
    id: 9,
    title: 'Frittiertes Gemüse',
    description: 'Frittierte Aubergine, grüne und rote Spitzpaprika',
    price: '6,50€',
    image: MantiImg,
    badge: 'Vegetarisch',
    calories: '320 kcal',
    time: '15 min',
    category: 'beilagen',
    allergens: [],
    hinweis: 'Die Allergene, Inhaltsstoffe und Nährwerte können sich beim Hinzufügen oder Wechseln von Zutaten ändern.'
  },
  {
    id: 10,
    title: 'Biber Dolması',
    description: 'Zwei grüne Paprika, gefüllt mit Reis und Gemüse',
    price: '6,50€',
    image: MantiImg,
    badge: 'Vegan',
    calories: '280 kcal',
    time: '20 min',
    category: 'beilagen',
    allergens: [],
    hinweis: 'Die Allergene, Inhaltsstoffe und Nährwerte können sich beim Hinzufügen oder Wechseln von Zutaten ändern.'
  },
  {
    id: 11,
    title: 'İçli Köfte',
    description: 'Handgemachtes, gefülltes Bulgur-Bällchen mit Rinderhackfüllung',
    price: '3,00€',
    image: MantiImg,
    badge: 'Beliebt',
    calories: '220 kcal',
    time: '10 min',
    category: 'beilagen',
    allergens: ['Weizen'],
    hinweis: 'Die Allergene, Inhaltsstoffe und Nährwerte können sich beim Hinzufügen oder Wechseln von Zutaten ändern.'
  },
  // DESSERTS
  {
    id: 12,
    title: 'Milchreis',
    description: 'Cremiger türkischer Milchreis',
    price: '4,00€',
    image: MantiImg,
    badge: 'Süß',
    calories: '250 kcal',
    time: '5 min',
    category: 'desserts',
    allergens: ['Laktose'],
    hinweis: 'Die Allergene, Inhaltsstoffe und Nährwerte können sich beim Hinzufügen oder Wechseln von Zutaten ändern.'
  },
  {
    id: 13,
    title: 'Lava Cake',
    description: 'Lava Cake mit Walnuss und Schokosoße',
    price: '4,00€',
    image: MantiImg,
    badge: 'Empfehlung',
    calories: '380 kcal',
    time: '10 min',
    category: 'desserts',
    allergens: ['Laktose', 'Weizen', 'Nüsse', 'Ei'],
    hinweis: 'Die Allergene, Inhaltsstoffe und Nährwerte können sich beim Hinzufügen oder Wechseln von Zutaten ändern.'
  },
  // SALATE
  {
    id: 14,
    title: 'Eingelegtes scharfe Peperoni',
    description: 'Eingelegtes scharfe Peperoni',
    price: '3,00€',
    image: MantiImg,
    badge: 'Scharf',
    calories: '45 kcal',
    time: '2 min',
    category: 'salate',
    allergens: [],
    hinweis: 'Die Allergene, Inhaltsstoffe und Nährwerte können sich beim Hinzufügen oder Wechseln von Zutaten ändern.'
  },
  {
    id: 15,
    title: 'Hirtensalat',
    description: 'Aus Tomaten, Gurken, Zwiebeln, grüne Spitzpaprika und Petersilie',
    price: '6,00€',
    image: MantiImg,
    badge: 'Frisch',
    calories: '120 kcal',
    time: '5 min',
    category: 'salate',
    allergens: [],
    hinweis: 'Die Allergene, Inhaltsstoffe und Nährwerte können sich beim Hinzufügen oder Wechseln von Zutaten ändern.'
  },
  {
    id: 16,
    title: 'Eingelegtes Gemüse',
    description: 'Eingelegtes Gemüse nach türkischer Art',
    price: '3,00€',
    image: MantiImg,
    badge: 'Traditionell',
    calories: '60 kcal',
    time: '2 min',
    category: 'salate',
    allergens: [],
    hinweis: 'Die Allergene, Inhaltsstoffe und Nährwerte können sich beim Hinzufügen oder Wechseln von Zutaten ändern.'
  },
  // GETRÄNKE - Wasser & Klassiker
  {
    id: 17,
    title: 'Black Forest Still 0,25L',
    description: 'Stilles Mineralwasser',
    price: '2,90€',
    category: 'getraenke',
    subCategory: 'wasser'
  },
  {
    id: 18,
    title: 'Peterstaler Gourmet Classic 0,25L',
    description: 'Natürliches Mineralwasser mit Kohlensäure versetzt',
    price: '2,00€',
    category: 'getraenke',
    subCategory: 'wasser'
  },
  {
    id: 19,
    title: 'Ayran 250ML',
    description: 'Traditionelles türkisches Joghurtgetränk',
    price: '2,00€',
    category: 'getraenke',
    subCategory: 'klassiker'
  },
  {
    id: 20,
    title: 'Uludağ Gazoz',
    description: 'Original Türkisches Erfrischungsgetränk',
    price: '3,00€',
    category: 'getraenke',
    subCategory: 'klassiker'
  },
  // GETRÄNKE - Fritz Kola
  {
    id: 21,
    title: 'Fritz Kola',
    description: 'Die Kola mit dem Koffein-Kick',
    price: '2,90€',
    category: 'getraenke',
    subCategory: 'fritz'
  },
  {
    id: 22,
    title: 'Fritz Kola Zero',
    description: 'Ohne Zucker, voller Geschmack',
    price: '2,90€',
    category: 'getraenke',
    subCategory: 'fritz'
  },
  {
    id: 23,
    title: 'Fritz Kola Mischmasch',
    description: 'Kola trifft Orange',
    price: '2,90€',
    category: 'getraenke',
    subCategory: 'fritz'
  },
  {
    id: 24,
    title: 'Fritz Limo Zitrone',
    description: 'Spritzige Zitronenlimonade',
    price: '2,90€',
    category: 'getraenke',
    subCategory: 'fritz'
  },
  {
    id: 25,
    title: 'Fritz Limo Orange',
    description: 'Fruchtige Orangenlimonade',
    price: '2,90€',
    category: 'getraenke',
    subCategory: 'fritz'
  },
  {
    id: 26,
    title: 'Fritz Anjola Ananas Limette Bio 0,33L',
    description: 'Bio Ananas-Limette Limonade',
    price: '2,90€',
    category: 'getraenke',
    subCategory: 'fritz'
  },
  {
    id: 27,
    title: 'Fritz Apfel Kirsch Holunder 0,33L',
    description: 'Apfel-Kirsch-Holunder Mix',
    price: '2,90€',
    category: 'getraenke',
    subCategory: 'fritz'
  },
  {
    id: 28,
    title: 'Fritz Apfelschorle 0,33L',
    description: 'Erfrischende Apfelschorle',
    price: '2,90€',
    category: 'getraenke',
    subCategory: 'fritz'
  },
  // GETRÄNKE - Elephant Bay
  {
    id: 29,
    title: 'Elephant Bay Lemon',
    description: 'Erfrischend zitronig',
    price: '3,50€',
    category: 'getraenke',
    subCategory: 'elephant'
  },
  {
    id: 30,
    title: 'Elephant Bay Mandarin Lemonade',
    description: 'Mandarinen Limonade',
    price: '3,50€',
    category: 'getraenke',
    subCategory: 'elephant'
  },
  {
    id: 31,
    title: 'Elephant Bay Mango Pineapple',
    description: 'Mango trifft Ananas',
    price: '3,50€',
    category: 'getraenke',
    subCategory: 'elephant'
  },
  {
    id: 32,
    title: 'Elephant Bay Passion Fruit',
    description: 'Exotische Passionsfrucht',
    price: '3,50€',
    category: 'getraenke',
    subCategory: 'elephant'
  },
  {
    id: 33,
    title: 'Elephant Bay Peach',
    description: 'Erfrischungsgetränk mit Pfirsich Geschmack',
    price: '3,50€',
    category: 'getraenke',
    subCategory: 'elephant'
  },
  {
    id: 34,
    title: 'Elephant Bay Pink Grapefruit',
    description: 'Herb-süße Grapefruit',
    price: '3,50€',
    category: 'getraenke',
    subCategory: 'elephant'
  },
  {
    id: 35,
    title: 'Elephant Bay Pomegranate',
    description: 'Erfrischungsgetränk mit Granatapfel Geschmack',
    price: '3,50€',
    category: 'getraenke',
    subCategory: 'elephant'
  },
  {
    id: 36,
    title: 'Elephant Bay Raspberry',
    description: 'Erfrischungsgetränk mit Himbeer Geschmack',
    price: '3,50€',
    category: 'getraenke',
    subCategory: 'elephant'
  },
  {
    id: 37,
    title: 'Elephant Bay Water Melon',
    description: 'Sommerliche Wassermelone',
    price: '3,50€',
    category: 'getraenke',
    subCategory: 'elephant'
  },
  {
    id: 38,
    title: 'Elephant Bay Cherry',
    description: 'Süße Kirsche',
    price: '3,50€',
    category: 'getraenke',
    subCategory: 'elephant'
  },
  {
    id: 39,
    title: 'Elephant Bay Exotic',
    description: 'Exotischer Fruchtmix',
    price: '3,50€',
    category: 'getraenke',
    subCategory: 'elephant'
  },
  {
    id: 40,
    title: 'Elephant Bay Lime Mint',
    description: 'Limette trifft Minze',
    price: '3,50€',
    category: 'getraenke',
    subCategory: 'elephant'
  },
  {
    id: 41,
    title: 'Elephant Bay Blue Berry',
    description: 'Erfrischungsgetränk mit Heidelbeer Geschmack',
    price: '3,50€',
    category: 'getraenke',
    subCategory: 'elephant'
  },
  // EXTRAS
  {
    id: 42,
    title: 'Joghurt mit Knoblauch 100ml',
    description: 'Joghurt mit Knoblauch 100 ml',
    price: '0,70€',
    category: 'extras',
    allergens: ['Laktose'],
    hinweis: 'Die Allergene, Inhaltsstoffe und Nährwerte können sich beim Hinzufügen oder Wechseln von Zutaten ändern.'
  },
  {
    id: 43,
    title: 'Joghurt ohne Knoblauch 100ml',
    description: 'Purer Joghurt 100 ml',
    price: '0,70€',
    category: 'extras',
    allergens: ['Laktose'],
    hinweis: 'Die Allergene, Inhaltsstoffe und Nährwerte können sich beim Hinzufügen oder Wechseln von Zutaten ändern.'
  },
  {
    id: 44,
    title: 'Tomatenmarksauce 80ml',
    description: 'Hausgemachte Tomatenmarksauce',
    price: '0,70€',
    category: 'extras',
    allergens: [],
    hinweis: 'Die Allergene, Inhaltsstoffe und Nährwerte können sich beim Hinzufügen oder Wechseln von Zutaten ändern.'
  }
];

// Info Modal Component
const InfoModal: React.FC<{ item: MenuItem; onClose: () => void }> = ({ item, onClose }) => {
  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      {/* Backdrop with blur */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in" />
      
      {/* Modal */}
      <div 
        className="relative bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl animate-modal-pop"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with gradient accent */}
        <div className="relative bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900 px-6 py-8 text-white">
          <div className="absolute top-0 left-0 w-full h-full opacity-20">
            <div className="absolute top-4 right-4 w-32 h-32 bg-orange-500 rounded-full blur-3xl" />
            <div className="absolute bottom-4 left-4 w-24 h-24 bg-orange-600 rounded-full blur-2xl" />
          </div>
          
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all duration-300 hover:rotate-90"
          >
            <X className="w-5 h-5 text-white" />
          </button>
          
          <div className="relative">
            {item.badge && (
              <span className="inline-block px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 text-xs font-semibold mb-3 border border-orange-500/30">
                {item.badge}
              </span>
            )}
            <h3 className="text-2xl font-bold tracking-tight">{item.title}</h3>
            <p className="text-stone-300 text-sm mt-2 leading-relaxed">{item.description}</p>
          </div>
        </div>
        
        {/* Content */}
        <div className="px-6 py-6 space-y-6">
          {/* Quick Stats - only show if available */}
          {(item.calories || item.time) && (
            <div className="flex gap-4">
              {item.calories && (
                <div className="flex-1 bg-stone-50 rounded-2xl p-4 text-center border border-stone-100">
                  <Flame className="w-5 h-5 text-orange-500 mx-auto mb-1" />
                  <span className="text-xs text-stone-500 block">Kalorien</span>
                  <span className="text-sm font-semibold text-stone-900">{item.calories}</span>
                </div>
              )}
              {item.time && (
                <div className="flex-1 bg-stone-50 rounded-2xl p-4 text-center border border-stone-100">
                  <Clock className="w-5 h-5 text-orange-500 mx-auto mb-1" />
                  <span className="text-xs text-stone-500 block">Zubereitung</span>
                  <span className="text-sm font-semibold text-stone-900">{item.time}</span>
                </div>
              )}
              <div className="flex-1 bg-orange-50 rounded-2xl p-4 text-center border border-orange-100">
                <span className="text-lg font-bold text-orange-600">{item.price}</span>
                <span className="text-xs text-orange-500 block mt-1">pro Portion</span>
              </div>
            </div>
          )}
          
          {/* Price only for drinks */}
          {!item.calories && !item.time && (
            <div className="bg-orange-50 rounded-2xl p-5 text-center border border-orange-100">
              <span className="text-2xl font-bold text-orange-600">{item.price}</span>
              <span className="text-sm text-orange-500 block mt-1">pro Stück</span>
            </div>
          )}
          
          {/* Allergens */}
          {item.allergens && item.allergens.length > 0 && (
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-5 border border-orange-100/50">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
                  <span className="text-orange-600 text-sm">⚠️</span>
                </div>
                <h4 className="text-sm font-bold text-stone-900 uppercase tracking-wide">Allergene</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {item.allergens.map((allergen, idx) => (
                  <span 
                    key={idx}
                    className="px-3 py-1.5 bg-white rounded-full text-xs font-medium text-stone-700 shadow-sm border border-stone-200"
                  >
                    {allergen}
                  </span>
                ))}
              </div>
            </div>
          )}
          
          {/* Notice */}
          {item.hinweis && (
            <div className="bg-stone-50 rounded-2xl p-5 border border-stone-100">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-full bg-stone-200 flex items-center justify-center">
                  <Info className="w-4 h-4 text-stone-600" />
                </div>
                <h4 className="text-sm font-bold text-stone-900 uppercase tracking-wide">Bitte beachte</h4>
              </div>
              <p className="text-xs text-stone-500 leading-relaxed">{item.hinweis}</p>
            </div>
          )}
        </div>
        
        {/* Footer */}
        <div className="px-6 pb-6">
          <button 
            onClick={onClose}
            className="w-full py-4 bg-stone-900 hover:bg-orange-600 text-white rounded-2xl font-semibold transition-all duration-300 shadow-lg shadow-stone-900/20 hover:shadow-orange-500/30 hover:scale-[1.02] active:scale-[0.98]"
          >
            Verstanden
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

// Manti Customization Modal
const MantiCustomizeModal: React.FC<{ 
  item: MenuItem; 
  onClose: () => void;
  onAddToCart: (item: MenuItem, quantity: number, extras: CartExtra[], notes: string, veganYoghurt: boolean) => void;
}> = ({ item, onClose, onAddToCart }) => {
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

  const basePrice = parseFloat(item.price.replace(',', '.').replace('€', ''));
  const totalPrice = (basePrice + getExtrasTotal()) * quantity;

  const handleAddToCart = () => {
    const selectedExtras: CartExtra[] = Object.entries(extras)
      .filter(([_, qty]) => qty > 0)
      .map(([id, qty]) => {
        const extra = mantiExtras.find(e => e.id === id)!;
        return { name: extra.name, price: extra.price, quantity: qty };
      });
    
    onAddToCart(item, quantity, selectedExtras, notes, veganYoghurt);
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
            {item.image && <img src={item.image} alt={item.title} className="w-full h-full object-cover" />}
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-lg font-bold text-stone-900">{item.title}</h2>
            <p className="text-sm text-stone-500 mt-1 line-clamp-2">{item.description}</p>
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
              <span className="text-lg font-bold text-orange-600">{item.price}</span>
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
                placeholder="Allergien, Sonderwünsche..."
                rows={2}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition-all text-sm resize-none"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-stone-100 p-4 bg-stone-50">
          <button
            onClick={handleAddToCart}
            className="w-full py-3 bg-stone-900 hover:bg-stone-800 text-white rounded-xl font-medium text-sm transition-all flex items-center justify-center gap-3"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>In den Warenkorb</span>
            <span className="bg-white/20 px-2 py-0.5 rounded-md text-xs">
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
          0% { opacity: 0; transform: scale(0.95) translateY(10px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-fade-in { animation: fade-in 0.2s ease-out forwards; }
        .animate-modal-pop { animation: modal-pop 0.25s ease-out forwards; }
      `}</style>
    </div>
  );
};

const categories = [
  { id: 'manti', name: 'Manti', icon: Utensils },
  { id: 'suppen', name: 'Suppen', icon: Soup },
  { id: 'beilagen', name: 'Beilagen', icon: UtensilsCrossed },
  { id: 'desserts', name: 'Desserts', icon: IceCream },
  { id: 'salate', name: 'Salate', icon: Leaf },
  { id: 'getraenke', name: 'Getränke', icon: Wine },
  { id: 'extras', name: 'Extras', icon: Sparkles },
];

const drinkSubCategories = [
  { id: 'all', name: 'Alle' },
  { id: 'wasser', name: 'Wasser' },
  { id: 'klassiker', name: 'Klassiker' },
  { id: 'fritz', name: 'Fritz Kola' },
  { id: 'elephant', name: 'Elephant Bay' },
];

// Drinks Grid View Component
const DrinksView: React.FC<{ items: MenuItem[]; onAddToCart: (item: MenuItem) => void }> = ({ items, onAddToCart }) => {
  const [activeSubCat, setActiveSubCat] = useState('all');
  
  const filteredDrinks = activeSubCat === 'all' 
    ? items 
    : items.filter(item => item.subCategory === activeSubCat);

  const groupedDrinks = filteredDrinks.reduce((acc, drink) => {
    const cat = drink.subCategory || 'other';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(drink);
    return acc;
  }, {} as Record<string, MenuItem[]>);

  const subCatNames: Record<string, string> = {
    wasser: '💧 Wasser & Mineralwasser',
    klassiker: '⭐ Klassiker',
    fritz: '🍋 Fritz Kola',
    elephant: '🐘 Elephant Bay',
  };

  return (
    <div className="space-y-6">
      {/* Sub-category pills */}
      <div className="flex flex-wrap gap-2 justify-center">
        {drinkSubCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveSubCat(cat.id)}
            className={`
              px-4 py-2 rounded-full text-sm font-medium transition-all duration-300
              ${activeSubCat === cat.id 
                ? 'bg-stone-900 text-white shadow-lg shadow-stone-900/20' 
                : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
              }
            `}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Grouped drinks display */}
      {activeSubCat === 'all' ? (
        // Grouped view
        Object.entries(groupedDrinks).map(([category, drinks]) => (
          <div key={category} className="animate-fade-in-up">
            <div className="flex items-center gap-3 mb-4">
              <h3 className="text-lg font-semibold text-stone-800">{subCatNames[category] || category}</h3>
              <div className="flex-1 h-px bg-gradient-to-r from-stone-200 to-transparent" />
              <span className="text-xs text-stone-400 bg-stone-100 px-2 py-1 rounded-full">{drinks.length} Getränke</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {drinks.map((drink, idx) => (
                <DrinkCard key={drink.id} drink={drink} index={idx} onAddToCart={onAddToCart} />
              ))}
            </div>
          </div>
        ))
      ) : (
        // Flat view for filtered
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 animate-fade-in-up">
          {filteredDrinks.map((drink, idx) => (
            <DrinkCard key={drink.id} drink={drink} index={idx} onAddToCart={onAddToCart} />
          ))}
        </div>
      )}

      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

// Compact Drink Card
const DrinkCard: React.FC<{ drink: MenuItem; index: number; onAddToCart: (item: MenuItem) => void }> = ({ drink, index, onAddToCart }) => {
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    onAddToCart(drink);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  return (
    <div 
      className="group relative bg-white rounded-2xl p-4 border border-stone-100 hover:border-orange-200 hover:shadow-lg hover:shadow-orange-100/50 transition-all duration-300"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      {/* Gradient accent on hover */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-50 to-amber-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="relative flex items-center gap-4">
        {/* Icon/Emoji indicator */}
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-stone-100 to-stone-50 flex items-center justify-center text-xl group-hover:from-orange-100 group-hover:to-amber-50 transition-all duration-300 shrink-0">
          <Droplets className="w-5 h-5 text-stone-400 group-hover:text-orange-500 transition-colors" />
        </div>
        
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-semibold text-stone-900 truncate group-hover:text-orange-700 transition-colors">{drink.title}</h4>
          {drink.description && (
            <p className="text-xs text-stone-400 truncate mt-0.5">{drink.description}</p>
          )}
        </div>
        
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-sm font-bold text-stone-900 bg-stone-100 group-hover:bg-orange-100 group-hover:text-orange-700 px-3 py-1.5 rounded-lg transition-all">{drink.price}</span>
          <button 
            onClick={handleAddToCart}
            className={`w-8 h-8 flex items-center justify-center rounded-full transition-all duration-300 ${
              isAdded 
                ? 'bg-green-500 text-white scale-110' 
                : 'bg-stone-900 hover:bg-orange-500 text-white hover:scale-110'
            }`}
          >
            {isAdded ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </div>
  );
};

// Extras View Component  
const ExtrasView: React.FC<{ items: MenuItem[]; onInfoClick: (item: MenuItem) => void; onAddToCart: (item: MenuItem) => void }> = ({ items, onInfoClick, onAddToCart }) => {
  const [addedItems, setAddedItems] = useState<Record<number, boolean>>({});

  const handleAdd = (item: MenuItem) => {
    onAddToCart(item);
    setAddedItems(prev => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedItems(prev => ({ ...prev, [item.id]: false }));
    }, 1500);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((item, index) => (
        <div 
          key={item.id}
          className="group relative bg-white rounded-2xl p-5 border border-stone-100 hover:border-orange-200 hover:shadow-xl hover:shadow-orange-100/50 transition-all duration-300 animate-fade-in-up"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-50 to-amber-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <div className="relative">
            <div className="flex items-start justify-between mb-3">
              <h4 className="text-base font-semibold text-stone-900">{item.title}</h4>
              <span className="text-lg font-bold text-orange-600">{item.price}</span>
            </div>
            
            <p className="text-xs text-stone-500 mb-4">{item.description}</p>
            
            <div className="flex items-center justify-between pt-3 border-t border-stone-100">
              <button 
                onClick={() => onInfoClick(item)}
                className="text-xs text-stone-500 hover:text-orange-600 transition-colors flex items-center gap-1"
              >
                <Info className="w-3.5 h-3.5" />
                Details
              </button>
              <button 
                onClick={() => handleAdd(item)}
                className={`w-8 h-8 flex items-center justify-center rounded-full transition-all duration-300 ${
                  addedItems[item.id]
                    ? 'bg-green-500 text-white scale-110'
                    : 'bg-stone-900 hover:bg-orange-500 text-white'
                }`}
              >
                {addedItems[item.id] ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      ))}
      
      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

// Product Card Component for standard items
const ProductCard: React.FC<{ 
  item: MenuItem; 
  index: number; 
  onInfoClick: (item: MenuItem) => void;
  onAddToCart: (item: MenuItem) => void;
}> = ({ item, index, onInfoClick, onAddToCart }) => {
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    onAddToCart(item);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  return (
    <div className="group flex flex-col gap-4 opacity-0 animate-slide-up" style={{ animationDelay: `${100 + index * 100}ms` }}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-stone-200">
        <img src={item.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={item.title} />
        {item.badge && (
          <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md">
            <span className="text-[10px] uppercase font-semibold text-stone-800 tracking-wide">{item.badge}</span>
          </div>
        )}
        {/* Info Button */}
        <button 
          onClick={() => onInfoClick(item)}
          className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-white/90 backdrop-blur-sm hover:bg-orange-500 hover:text-white text-stone-700 transition-all duration-300 shadow-sm hover:shadow-md hover:scale-110"
        >
          <Info className="w-4 h-4" />
        </button>
      </div>
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-base font-medium text-stone-900">{item.title}</h3>
          <p className="line-clamp-2 text-xs text-stone-500 mt-1">{item.description}</p>
        </div>
        <span className="text-sm font-medium text-stone-900">{item.price}</span>
      </div>
      {(item.calories || item.time) && (
        <div className="flex gap-4 border-stone-200/60 border-t mt-auto pt-2 items-center">
          {item.calories && (
            <div className="flex items-center gap-1.5 text-xs text-stone-500">
              <Flame className="w-3.5 h-3.5" /> {item.calories}
            </div>
          )}
          {item.time && (
            <div className="flex items-center gap-1.5 text-xs text-stone-500">
              <Clock className="w-3.5 h-3.5" /> {item.time}
            </div>
          )}
          <button 
            onClick={handleAddToCart}
            className={`ml-auto w-8 h-8 flex items-center justify-center rounded-full transition-all shadow-sm ${
              isAdded 
                ? 'bg-green-500 scale-110' 
                : 'bg-stone-900 hover:bg-orange-600'
            } text-white`}
          >
            {isAdded ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
          </button>
        </div>
      )}
    </div>
  );
};

// Toast notification for cart additions
interface ToastData {
  item: string;
  quantity: number;
  extras?: CartExtra[];
}

const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('manti');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [customizeItem, setCustomizeItem] = useState<MenuItem | null>(null);
  const [toast, setToast] = useState<ToastData | null>(null);
  const { addToCart } = useCart();

  // Auto-hide toast after 3 seconds
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Filter items by category
  const filteredItems = menuItems.filter(item => item.category === activeCategory);

  // Handle add to cart for simple items
  const handleAddToCart = (item: MenuItem) => {
    addToCart({
      id: item.id,
      title: item.title,
      description: item.description,
      price: item.price,
      image: item.image,
    });
    setToast({ item: item.title, quantity: 1 });
  };

  // Handle add to cart for Manti with customization
  const handleMantiAddToCart = (item: MenuItem, quantity: number, extras: CartExtra[], notes: string, veganYoghurt: boolean) => {
    addToCart({
      id: item.id,
      title: item.title,
      description: item.description,
      price: item.price,
      image: item.image,
      extras: extras.length > 0 ? extras : undefined,
      notes: notes || undefined,
      veganYoghurt: veganYoghurt || undefined,
    }, quantity);
    setToast({ item: item.title, quantity, extras: extras.length > 0 ? extras : undefined });
  };

  // Handle cart button click - open customization for Manti
  const handleCartClick = (item: MenuItem) => {
    if (item.category === 'manti') {
      setCustomizeItem(item);
    } else {
      handleAddToCart(item);
    }
  };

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
              <p className="text-lg text-stone-500 font-light leading-relaxed max-w-xl mx-auto">Lass dich verwöhnen und bestelle hier unsere leckeren hausgemachten Speisen.</p>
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
                  const itemCount = menuItems.filter(item => item.category === cat.id).length;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`
                        relative flex flex-col items-center justify-center gap-1 px-2 py-3 rounded-xl text-xs font-medium transition-all duration-300
                        ${isActive 
                          ? 'bg-white text-stone-900 shadow-sm ring-1 ring-black/5' 
                          : 'text-stone-500 hover:text-stone-900 hover:bg-stone-200/60'
                        }
                      `}
                    >
                      <Icon className={`w-5 h-5 ${isActive ? 'text-orange-600' : 'text-stone-400'}`} />
                      <span className="truncate w-full text-center">{cat.name}</span>
                      {isActive && (
                        <span className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                          {itemCount}
                        </span>
                      )}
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
                  const itemCount = menuItems.filter(item => item.category === cat.id).length;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`
                        relative flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 whitespace-nowrap
                        ${isActive 
                          ? 'bg-white text-stone-900 shadow-sm ring-1 ring-black/5' 
                          : 'text-stone-500 hover:text-stone-900 hover:bg-stone-200/60'
                        }
                      `}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? 'text-orange-600' : 'text-stone-400'}`} />
                      <span>{cat.name}</span>
                      {isActive && (
                        <span className="ml-1 px-2 py-0.5 bg-orange-100 text-orange-600 text-xs font-bold rounded-full">
                          {itemCount}
                        </span>
                      )}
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
        <div className="max-w-7xl mx-auto">
          {/* Category Title */}
          <div className="mb-8 flex items-center gap-4">
            <h3 className="text-2xl font-bold text-stone-900 capitalize">
              {categories.find(c => c.id === activeCategory)?.name}
            </h3>
            <div className="flex-1 h-px bg-gradient-to-r from-stone-200 to-transparent" />
            <span className="text-sm text-stone-400">
              {filteredItems.length} {filteredItems.length === 1 ? 'Produkt' : 'Produkte'}
            </span>
          </div>

          {/* Drinks special view */}
          {activeCategory === 'getraenke' ? (
            <DrinksView items={filteredItems} onAddToCart={handleAddToCart} />
          ) : activeCategory === 'extras' ? (
            <ExtrasView items={filteredItems} onInfoClick={setSelectedItem} onAddToCart={handleAddToCart} />
          ) : (
            /* Standard Grid View for other categories */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {filteredItems.map((item, index) => (
                <ProductCard 
                  key={item.id} 
                  item={item} 
                  index={index} 
                  onInfoClick={setSelectedItem}
                  onAddToCart={handleCartClick}
                />
              ))}
            </div>
          )}
        </div>

        <div className="animate-slide-up text-center opacity-0 mt-12" style={{ animationDelay: '800ms' }}>
          <p className="text-xs text-stone-400">* Die Preise können nach Auswahl des Stores variieren.</p>
        </div>
      </section>

      {/* Info Modal */}
      {selectedItem && (
        <InfoModal item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}

      {/* Manti Customization Modal */}
      {customizeItem && (
        <MantiCustomizeModal 
          item={customizeItem} 
          onClose={() => setCustomizeItem(null)} 
          onAddToCart={handleMantiAddToCart}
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
    </>
  );
};

export default MenuSection;