import React from 'react';
import { ArrowRight, Utensils, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <div className="relative bg-white overflow-hidden">
      {/* Background decoration */}
      <div className="hidden lg:block absolute top-0 bottom-0 left-3/4 w-screen bg-orange-50 -z-10" />
      
      <div className="max-w-7xl mx-auto">
        <div className="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32 pt-12 sm:pt-16 px-4 sm:px-6 lg:px-8">
          <main className="mx-auto max-w-7xl">
            <div className="sm:text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 text-primary text-xs font-bold mb-5 border border-orange-100 shadow-sm">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Superfast 30-min Express Delivery</span>
              </div>

              <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl lg:leading-tight">
                <span className="block xl:inline">Craving something?</span>{' '}
                <span className="block text-primary">We deliver it hot & fast!</span>
              </h1>
              <p className="mt-4 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0 leading-relaxed">
                Discover the finest restaurants and cuisines in your city. From royal biryanis and cheesy pizzas to sizzling burgers and authentic sweets, get everything delivered to your doorstep.
              </p>

              <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:justify-center lg:justify-start gap-4">
                <div className="rounded-full shadow-lg hover:shadow-xl transition-shadow">
                  <Link
                    to="/category/all"
                    className="w-full flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-full text-white bg-primary hover:bg-primaryHover md:text-lg md:px-10 transition-colors group"
                  >
                    <Utensils className="w-5 h-5 mr-2" />
                    Order Now
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
                <div>
                  <a
                    href="#restaurants"
                    className="w-full flex items-center justify-center px-8 py-4 border-2 border-orange-100 text-base font-bold rounded-full text-primary bg-white hover:bg-orange-50 md:text-lg md:px-10 transition-colors"
                  >
                    Explore Restaurants
                  </a>
                </div>
              </div>

              {/* Highlights badge row */}
              <div className="mt-10 pt-8 border-t border-gray-100 flex items-center justify-center lg:justify-start gap-6 sm:gap-8 text-gray-600 text-xs sm:text-sm font-semibold">
                <div className="flex items-center gap-2">
                  <span className="text-xl">⚡</span>
                  <span>Fast Delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xl">🌟</span>
                  <span>4.9+ Rated Food</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xl">🛡️</span>
                  <span>Live Tracking</span>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
        <div className="h-64 w-full sm:h-72 md:h-96 lg:w-full lg:h-full relative overflow-hidden">
          <img
            className="w-full h-full object-cover rounded-bl-full shadow-2xl absolute inset-0 object-center"
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80"
            alt="Delicious food spread"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/20 to-transparent lg:via-transparent"></div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
