import React from 'react';
import { MapPin, Phone, Globe, Clock, Leaf, Utensils } from 'lucide-react';
import LogoImg from '../Bilder/Logo.png';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand & Description */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <img src={LogoImg} alt="Manti Manufaktur" className="w-12 h-12 object-contain" />
              <div>
                <h3 className="text-xl font-semibold text-white">Manti Manufaktur</h3>
                <p className="text-xs text-orange-400">Handgemacht mit Liebe</p>
              </div>
            </div>
            <p className="text-sm text-stone-400 leading-relaxed mb-4">
              Authentische türkische Küche und handgemachte Manti nach traditionellem Familienrezept.
            </p>
            <div className="flex flex-wrap gap-2">
              <div className="px-3 py-1.5 rounded-full bg-stone-800 text-xs text-stone-300 flex items-center gap-1.5">
                <Utensils className="w-3 h-3" />
                <span>Sitzplätze im Freien</span>
              </div>
              <div className="px-3 py-1.5 rounded-full bg-stone-800 text-xs text-stone-300 flex items-center gap-1.5">
                <Leaf className="w-3 h-3" />
                <span>Vegane Gerichte</span>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="md:col-span-1">
            <h4 className="text-sm font-semibold text-white mb-6">Kontakt</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-stone-300">Zielstraße 14</p>
                  <p className="text-sm text-stone-300">68169 Mannheim</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-orange-500 flex-shrink-0" />
                <a href="tel:062117885937" className="text-sm text-stone-300 hover:text-orange-400 transition-colors">
                  0621 17885937
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-orange-500 flex-shrink-0" />
                <a href="https://mantimanufaktur.de" target="_blank" rel="noopener noreferrer" className="text-sm text-stone-300 hover:text-orange-400 transition-colors">
                  mantimanufaktur.de
                </a>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="md:col-span-1">
            <h4 className="text-sm font-semibold text-white mb-6">Öffnungszeiten</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="text-stone-300 mb-2">Samstag ab 10:00 Uhr</p>
                  <a href="#" className="text-orange-400 hover:text-orange-300 transition-colors text-xs">
                    Weitere Öffnungszeiten →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-xs text-stone-500">
            © 2025 Manti Manufaktur. Alle Rechte vorbehalten.
          </div>
          <div className="flex gap-6 text-xs text-stone-400">
            <a href="#" className="hover:text-orange-400 transition-colors">Impressum</a>
            <a href="#" className="hover:text-orange-400 transition-colors">Datenschutz</a>
            <a href="#" className="hover:text-orange-400 transition-colors">AGB</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;