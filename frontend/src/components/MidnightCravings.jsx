import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Moon, Flame, Star, Clock, Plus, Check, ChevronRight, ShoppingCart, Sparkles } from 'lucide-react';
import { getMidnightCravings } from '../data/foodData';
import { useCart } from '../context/CartContext';

const NIGHT_FILTERS = [
  'All Night Picks',
  'Shawarma & Burgers',
  'Snacks & Fries',
  'Savory & Spicy',
  'Sweet & Coffee',
  'Under ₹199',
];

const MidnightCravings = ({ isFullPage = false }) => {
  const { addToCart } = useCart();

  const [selectedFilter, setSelectedFilter] = useState('All Night Picks');
  const [addedFeedback, setAddedFeedback] = useState({});
  const [toastMessage, setToastMessage] = useState(null);

  const allMidnightItems = useMemo(() => getMidnightCravings(), []);

  const items = useMemo(() => {
    const filtered = allMidnightItems.filter((item) => {
      if (selectedFilter === 'All Night Picks') return true;
      if (selectedFilter === 'Under ₹199') return item.price <= 199;
      return item.midnightTag === selectedFilter;
    });
    return isFullPage ? filtered : filtered.slice(0, 6);
  }, [allMidnightItems, selectedFilter, isFullPage]);

  const handleAdd = (food) => {
    addToCart({
      id: food.id,
      food_id: food.id,
      name: food.name,
      price: food.price,
      image: food.image,
      restaurant: food.restaurant || `${food.category} Kitchen`,
      category: food.category,
    });
    setAddedFeedback((prev) => ({ ...prev, [food.id]: true }));
    setToastMessage(`Added "${food.name}" to your Midnight Cravings cart!`);
    setTimeout(() => {
      setAddedFeedback((prev) => ({ ...prev, [food.id]: false }));
    }, 1600);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  return (
    <section
      id="midnight"
      className={`${
        isFullPage ? 'py-10 flex-grow' : 'py-16'
      } bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white relative overflow-hidden`}
    >
      {/* Subtle Night Ambient Glow */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

      {toastMessage && (
        <div className="fixed bottom-6 left-6 z-40 bg-indigo-950 border border-indigo-700 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-fade-in">
          <Moon className="w-4 h-4 text-amber-300" />
          <span className="text-xs sm:text-sm font-semibold">{toastMessage}</span>
          <Link
            to="/cart"
            className="inline-flex items-center gap-1 bg-amber-400 text-slate-950 text-xs font-extrabold px-3 py-1 rounded-full hover:bg-amber-300 transition-colors"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            Cart
          </Link>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 bg-indigo-900/80 text-amber-300 text-xs font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-3 border border-indigo-700/80">
              <Moon className="w-3.5 h-3.5 fill-current text-amber-300" />
              <span>Midnight Cravings • 11 PM – 3 AM Kitchen Open</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              Late-Night Food Collection
            </h2>
            <p className="mt-2.5 text-base sm:text-lg text-slate-300 max-w-2xl">
              Craving cheesy fries, smoky Arabian shawarmas, loaded burgers, or warm brownies after dark? Delivered piping hot till 3 AM.
            </p>
          </div>

          {!isFullPage && (
            <Link
              to="/midnight"
              className="inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm px-5 py-3.5 rounded-2xl shadow-lg transition-all self-start lg:self-auto"
            >
              <span>View Full Midnight Menu ({allMidnightItems.length})</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        {/* Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 scrollbar-hide">
          {NIGHT_FILTERS.map((f) => {
            const active = selectedFilter === f;
            return (
              <button
                key={f}
                onClick={() => setSelectedFilter(f)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all border ${
                  active
                    ? 'bg-amber-400 text-slate-950 border-amber-400 shadow-md'
                    : 'bg-slate-900/70 text-slate-300 border-slate-700 hover:border-amber-400/60 hover:text-white'
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>

        {/* Midnight Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {items.map((food) => {
            const isAdded = addedFeedback[food.id];
            return (
              <div
                key={food.id}
                className="bg-slate-900/80 backdrop-blur-sm rounded-3xl overflow-hidden border border-slate-800 hover:border-amber-400/50 flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1 shadow-xl"
              >
                <div>
                  <div className="relative h-48 overflow-hidden bg-slate-800">
                    <img
                      src={food.image}
                      alt={food.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-slate-950/85 backdrop-blur-sm text-amber-300 text-[11px] font-black px-3 py-1 rounded-full border border-amber-400/30 flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      <span>{food.midnightTag}</span>
                    </div>
                    <div className="absolute top-3 right-3 bg-slate-950/85 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center text-xs font-bold text-white">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-current mr-1" />
                      <span>{food.rating}</span>
                    </div>
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent px-4 py-2.5 flex items-center justify-between text-[11px] text-slate-200">
                      <span className="font-semibold truncate">{food.lateNightNote}</span>
                      <span className="flex items-center gap-1 font-bold text-amber-300 flex-shrink-0 ml-2">
                        <Clock className="w-3 h-3" /> {food.prepTime}
                      </span>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex items-start gap-2">
                      <span
                        className={`mt-1 w-3.5 h-3.5 rounded-sm border-2 flex items-center justify-center flex-shrink-0 ${
                          food.isVeg ? 'border-emerald-400' : 'border-red-400'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            food.isVeg ? 'bg-emerald-400' : 'bg-red-400'
                          }`}
                        />
                      </span>
                      <h3 className="text-lg font-extrabold text-white leading-snug group-hover:text-amber-300 transition-colors">
                        {food.name}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                      {food.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-black text-white">₹{food.price}</span>
                    {food.price <= 199 && (
                      <span className="ml-2 text-[10px] font-extrabold bg-indigo-900 text-indigo-200 px-2 py-0.5 rounded-full">
                        Night Value
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => handleAdd(food)}
                    className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold flex items-center gap-1.5 transition-all ${
                      isAdded
                        ? 'bg-emerald-500 text-white'
                        : 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-4 h-4" /> Added
                      </>
                    ) : (
                      <>
                        <Flame className="w-4 h-4" /> Order Now
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MidnightCravings;
