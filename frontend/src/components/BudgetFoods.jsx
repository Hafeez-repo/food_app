import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Wallet, Star, Clock, Plus, Check, ChevronRight, ShoppingCart, Sparkles } from 'lucide-react';
import { getBudgetFoods } from '../data/foodData';
import { useCart } from '../context/CartContext';

const BUDGET_TIERS = [
  { maxPrice: 99, label: 'Under ₹99', tag: 'Pocket Saver' },
  { maxPrice: 149, label: 'Under ₹149', tag: 'Best Sellers' },
  { maxPrice: 199, label: 'Under ₹199', tag: 'Full Meals' },
];

const BudgetFoods = ({ isFullPage = false }) => {
  const { addToCart } = useCart();

  const [selectedTier, setSelectedTier] = useState(99);
  const [dietFilter, setDietFilter] = useState('all'); // 'all' | 'veg' | 'nonveg'
  const [addedFeedback, setAddedFeedback] = useState({});
  const [toastMessage, setToastMessage] = useState(null);

  const items = useMemo(() => {
    const base = getBudgetFoods(selectedTier).filter((item) => {
      if (dietFilter === 'veg') return item.isVeg === true;
      if (dietFilter === 'nonveg') return item.isVeg === false;
      return true;
    });
    return isFullPage ? base : base.slice(0, 8);
  }, [selectedTier, dietFilter, isFullPage]);

  const tierCounts = useMemo(() => {
    const counts = {};
    BUDGET_TIERS.forEach((t) => {
      counts[t.maxPrice] = getBudgetFoods(t.maxPrice).length;
    });
    return counts;
  }, []);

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
    setToastMessage(`Added "${food.name}" (₹${food.price}) to cart!`);
    setTimeout(() => {
      setAddedFeedback((prev) => ({ ...prev, [food.id]: false }));
    }, 1600);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  return (
    <section
      id="budget"
      className={`${
        isFullPage ? 'py-10 bg-gray-50 flex-grow' : 'py-16 bg-gradient-to-b from-amber-50/50 via-orange-50/30 to-white'
      } relative`}
    >
      {toastMessage && (
        <div className="fixed bottom-6 left-6 z-40 bg-gray-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-fade-in">
          <Wallet className="w-4 h-4 text-amber-400" />
          <span className="text-xs sm:text-sm font-semibold">{toastMessage}</span>
          <Link
            to="/cart"
            className="inline-flex items-center gap-1 bg-primary text-white text-xs font-extrabold px-3 py-1 rounded-full hover:bg-primaryHover transition-colors"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            Cart
          </Link>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-900 text-xs font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-3 border border-amber-200">
              <Wallet className="w-3.5 h-3.5 text-amber-700" />
              <span>Pocket-Friendly Value Menu</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-gray-900">
              Budget Foods — Under ₹99, ₹149 & ₹199
            </h2>
            <p className="mt-2.5 text-base sm:text-lg text-gray-600 max-w-2xl">
              Delicious crispy snacks, Shawarmas, Chai combos, Burgers, and desserts curated to fit every daily budget.
            </p>
          </div>

          {!isFullPage && (
            <Link
              to="/budget"
              className="inline-flex items-center gap-1.5 bg-gray-900 hover:bg-primary text-white font-bold text-sm px-5 py-3.5 rounded-2xl shadow-md hover:shadow-lg transition-all self-start lg:self-auto"
            >
              <span>View All Budget Meals</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        {/* Budget Tier Tabs + Diet Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-2.5">
            {BUDGET_TIERS.map((tier) => {
              const active = selectedTier === tier.maxPrice;
              return (
                <button
                  key={tier.maxPrice}
                  onClick={() => setSelectedTier(tier.maxPrice)}
                  className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition-all border flex items-center gap-2 ${
                    active
                      ? 'bg-primary text-white border-primary shadow-md scale-[1.02]'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-primary/50 hover:bg-orange-50'
                  }`}
                >
                  <Sparkles className={`w-3.5 h-3.5 ${active ? 'text-amber-200' : 'text-primary'}`} />
                  <span>{tier.label}</span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-black ${
                      active ? 'bg-white/20 text-white' : 'bg-orange-100 text-primary'
                    }`}
                  >
                    {tierCounts[tier.maxPrice]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            {[
              { key: 'all', label: 'All' },
              { key: 'veg', label: '🟢 Veg' },
              { key: 'nonveg', label: '🔴 Non-Veg' },
            ].map((d) => (
              <button
                key={d.key}
                onClick={() => setDietFilter(d.key)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
                  dietFilter === d.key
                    ? 'bg-gray-900 text-white border-gray-900'
                    : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-100'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((food) => {
            const isAdded = addedFeedback[food.id];
            return (
              <div
                key={food.id}
                className="bg-white rounded-3xl overflow-hidden shadow-soft hover:shadow-hover border border-gray-100 flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1"
              >
                <div>
                  <div className="relative h-44 overflow-hidden bg-gray-100">
                    <img
                      src={food.image}
                      alt={food.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-primary text-white text-xs font-black px-3 py-1 rounded-full shadow">
                      Under ₹{food.price <= 99 ? 99 : food.price <= 149 ? 149 : 199}
                    </div>
                    <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center shadow-sm">
                      <Star className="w-3.5 h-3.5 text-orange-500 fill-current" />
                      <span className="ml-1 text-xs font-bold text-gray-900">{food.rating}</span>
                    </div>
                  </div>

                  <div className="p-4">
                    <div className="flex items-center justify-between text-[11px] text-gray-400 font-semibold mb-1.5">
                      <span className="text-primary font-bold truncate">{food.category}</span>
                      <span className="flex items-center gap-1 flex-shrink-0">
                        <Clock className="w-3 h-3" /> {food.prepTime}
                      </span>
                    </div>

                    <div className="flex items-start gap-2">
                      <span
                        className={`mt-1 w-3.5 h-3.5 rounded-sm border-2 flex items-center justify-center flex-shrink-0 ${
                          food.isVeg ? 'border-emerald-600' : 'border-red-600'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            food.isVeg ? 'bg-emerald-600' : 'bg-red-600'
                          }`}
                        />
                      </span>
                      <h3 className="text-sm sm:text-base font-extrabold text-gray-900 leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                        {food.name}
                      </h3>
                    </div>

                    <p className="text-xs text-gray-500 mt-1.5 line-clamp-2">
                      {food.description}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4 pt-2 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xl font-black text-gray-900">₹{food.price}</span>
                  <button
                    onClick={() => handleAdd(food)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1 transition-all ${
                      isAdded
                        ? 'bg-emerald-600 text-white'
                        : 'bg-orange-50 text-primary hover:bg-primary hover:text-white'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Added
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" /> Add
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

export default BudgetFoods;
