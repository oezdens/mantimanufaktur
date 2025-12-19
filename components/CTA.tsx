import React from 'react';
import { Mail } from 'lucide-react';

const CTA: React.FC = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto bg-stone-100 rounded-3xl p-8 md:p-12 border border-stone-200 relative overflow-hidden">
        <div className="relative z-10 text-center">
          <h2 className="text-2xl md:text-3xl font-medium tracking-tight mb-4">Ready to taste the difference?</h2>
          <p className="text-sm text-stone-500 mb-8 max-w-md mx-auto">
            Build your first box today and get 20% off your first three deliveries. No commitment, cancel anytime.
          </p>

          <form className="flex flex-col sm:flex-row gap-3 max-w-sm mx-auto" onSubmit={(e) => e.preventDefault()}>
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full pl-10 pr-4 h-10 rounded-lg border border-stone-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-stone-900/10 placeholder:text-stone-400"
              />
            </div>
            <button 
              type="submit" 
              className="h-10 px-6 bg-orange-600 hover:bg-orange-700 text-white rounded-lg text-xs font-medium transition-colors shadow-md shadow-orange-900/10"
            >
              Get Started
            </button>
          </form>
          <p className="text-[10px] text-stone-400 mt-4">By subscribing you agree to our Terms of Service.</p>
        </div>

        {/* Abstract Graphic Background */}
        <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-orange-300 rounded-full blur-3xl mix-blend-multiply"></div>
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-stone-300 rounded-full blur-3xl mix-blend-multiply"></div>
        </div>
      </div>
    </section>
  );
};

export default CTA;