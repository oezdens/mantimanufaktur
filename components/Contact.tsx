import React from 'react';
import { MapPin, Phone, Clock, Mail, ArrowRight } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-stone-50" id="contact">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-slide-up opacity-0" style={{ animationDelay: '100ms' }}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-100 text-orange-700 mb-6">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
            </span>
            <span className="text-xs font-semibold">Wir freuen uns auf Sie</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-medium tracking-tighter text-stone-900 mb-4 leading-[1.1]">
            Kontakt, <br />
            <span className="text-stone-400">wir sind für Sie da</span>
          </h2>
          <p className="text-lg text-stone-500 font-light leading-relaxed max-w-xl mx-auto">
            Besuchen Sie uns oder rufen Sie uns an. Wir freuen uns auf Ihren Besuch!
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 animate-slide-up opacity-0" style={{ animationDelay: '200ms' }}>
          {/* Location Card */}
          <div className="group bg-white rounded-2xl p-6 border border-stone-200/60 shadow-sm hover:shadow-md transition-all duration-300 hover:border-orange-200">
            <div className="flex flex-col items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/20 group-hover:scale-110 transition-transform duration-300">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-stone-900 mb-1">Standort</h3>
                <p className="text-stone-500 text-sm leading-relaxed">
                  Musterstraße 123<br />
                  12345 Berlin
                </p>
                <a href="#" className="inline-flex items-center gap-1 text-orange-600 text-sm font-medium mt-3 hover:gap-2 transition-all">
                  Route anzeigen <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Phone Card */}
          <div className="group bg-white rounded-2xl p-6 border border-stone-200/60 shadow-sm hover:shadow-md transition-all duration-300 hover:border-orange-200">
            <div className="flex flex-col items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-stone-800 to-stone-900 flex items-center justify-center shadow-lg shadow-stone-900/20 group-hover:scale-110 transition-transform duration-300">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-stone-900 mb-1">Telefon</h3>
                <p className="text-stone-500 text-sm">Reservierungen</p>
                <a href="tel:+4930123456789" className="text-lg font-semibold text-stone-900 mt-2 block hover:text-orange-600 transition-colors">
                  +49 30 123 456 789
                </a>
              </div>
            </div>
          </div>

          {/* Hours Card */}
          <div className="group bg-white rounded-2xl p-6 border border-stone-200/60 shadow-sm hover:shadow-md transition-all duration-300 hover:border-orange-200">
            <div className="flex flex-col items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-400 to-orange-500 flex items-center justify-center shadow-lg shadow-orange-400/20 group-hover:scale-110 transition-transform duration-300">
                <Clock className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-stone-900 mb-2">Öffnungszeiten</h3>
                <div className="space-y-1 text-sm">
                  <p className="text-stone-500">Mo-Fr: <span className="text-stone-900 font-medium">11-22 Uhr</span></p>
                  <p className="text-stone-500">Sa: <span className="text-stone-900 font-medium">12-23 Uhr</span></p>
                  <p className="text-stone-500">So: <span className="text-stone-900 font-medium">12-21 Uhr</span></p>
                </div>
              </div>
            </div>
          </div>

          {/* Email Card */}
          <div className="group bg-white rounded-2xl p-6 border border-stone-200/60 shadow-sm hover:shadow-md transition-all duration-300 hover:border-orange-200">
            <div className="flex flex-col items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-stone-600 to-stone-700 flex items-center justify-center shadow-lg shadow-stone-600/20 group-hover:scale-110 transition-transform duration-300">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-stone-900 mb-1">E-Mail</h3>
                <p className="text-stone-500 text-sm">Schreiben Sie uns</p>
                <a href="mailto:info@manti-manufaktur.de" className="text-orange-600 font-medium mt-2 block hover:text-orange-700 transition-colors text-sm">
                  info@manti-manufaktur.de
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
