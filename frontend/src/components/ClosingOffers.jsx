import React, { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Leaf,
  Clock,
  Building2,
  Plus,
  Check,
  ChevronRight,
  Sparkles,
  Flame,
  ShoppingCart,
  Star,
} from 'lucide-react';
import { CLOSING_OFFERS_DATA } from '../data/foodData';
import { offersApi } from '../services/api';
import { useCart } from '../context/CartContext';

const ClosingOffers = ({ isFullPage = false }) => {
  const { addToCart } = useCart();
  const [searchParams] = useSearchParams();

  const [offers, setOffers] = useState(CLOSING_OFFERS_DATA);
  const [selectedHotel, setSelectedHotel] = useState('All Hotels');
  const [searchDish, setSearchDish] = useState('');
  const [dietFilter, setDietFilter] = useState('all'); // 'all' | 'veg' | 'nonveg'
  const [sortBy, setSortBy] = useState('closing'); // 'closing' | 'discount' | 'price'
  const [secondsTick, setSecondsTick] = useState(0);
  const [addedFeedback, setAddedFeedback] = useState({});
  const [toastMessage, setToastMessage] = useState(null);

  // Sync deep-link filters when navigated from AI Chef recommendation card
  useEffect(() => {
    if (!isFullPage) return;
    const hotelParam = searchParams.get('hotel');
    const qParam = searchParams.get('q');
    if (hotelParam) setSelectedHotel(hotelParam);
    if (qParam !== null) setSearchDish(qParam);
  }, [searchParams, isFullPage]);

  // Sync fresh offers from API while preserving instant first-paint data
  useEffect(() => {
    let active = true;
    offersApi
      .getAll()
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setOffers(data);
        }
      })
      .catch(() => {
        // Fallback dataset already active
      });
    return () => {
      active = false;
    };
  }, []);

  // Live countdown ticker so closing timers feel genuinely active
  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsTick((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const hotelNames = useMemo(() => {
    const unique = Array.from(new Set(offers.map((o) => o.restaurant)));
    return ['All Hotels', ...unique];
  }, [offers]);

  const filteredOffers = useMemo(() => {
    const q = searchDish.trim().toLowerCase();
    let list = offers.filter((offer) => {
      if (selectedHotel !== 'All Hotels' && offer.restaurant !== selectedHotel) {
        return false;
      }
      if (q && !offer.name.toLowerCase().includes(q) && !offer.restaurant.toLowerCase().includes(q)) {
        return false;
      }
      if (dietFilter === 'veg' && !offer.isVeg) return false;
      if (dietFilter === 'nonveg' && offer.isVeg) return false;
      return true;
    });

    if (sortBy === 'closing') {
      list = [...list].sort((a, b) => a.minutesLeft - b.minutesLeft);
    } else if (sortBy === 'discount') {
      list = [...list].sort((a, b) => b.discountPercent - a.discountPercent);
    } else if (sortBy === 'price') {
      list = [...list].sort((a, b) => a.price - b.price);
    }

    return isFullPage ? list : list.slice(0, 6);
  }, [offers, selectedHotel, searchDish, dietFilter, sortBy, isFullPage]);

  const totalPortionsAvailable = useMemo(
    () => offers.reduce((sum, o) => sum + (o.portionsLeft || 0), 0),
    [offers]
  );

  const totalWastePotentialKg = useMemo(
    () =>
      offers
        .reduce((sum, o) => sum + (o.wasteSavedKg || 0) * (o.portionsLeft || 1), 0)
        .toFixed(1),
    [offers]
  );

  const formatCountdown = (baseMinutes) => {
    const totalSeconds = Math.max(60, baseMinutes * 60 - (secondsTick % (baseMinutes * 60)));
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}m ${secs.toString().padStart(2, '0')}s`;
  };

  const handleAddOffer = (offer) => {
    addToCart({
      id: offer.id,
      food_id: offer.id,
      name: offer.name,
      price: offer.price,
      image: offer.image,
      restaurant: offer.restaurant,
      category: offer.category,
    });

    setAddedFeedback((prev) => ({ ...prev, [offer.id]: true }));
    setToastMessage(`Rescued "${offer.name}" from ${offer.restaurant} (Save ₹${offer.originalPrice - offer.price})!`);

    setTimeout(() => {
      setAddedFeedback((prev) => ({ ...prev, [offer.id]: false }));
    }, 1800);

    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  return (
    <section
      id="offers"
      className={`${
        isFullPage ? 'py-10 bg-gray-50 flex-grow' : 'py-16 bg-gradient-to-b from-emerald-50/70 via-amber-50/30 to-white border-y border-emerald-100/80'
      } relative`}
    >
      {/* Floating Eco Toast Feedback */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-emerald-700 flex items-center gap-3 animate-fade-in">
          <div className="w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
            <Leaf className="w-4 h-4 text-white" />
          </div>
          <span className="text-xs sm:text-sm font-semibold">{toastMessage}</span>
          <Link
            to="/cart"
            className="ml-2 inline-flex items-center gap-1 bg-white text-emerald-900 text-xs font-extrabold px-3 py-1.5 rounded-full hover:bg-emerald-50 transition-colors flex-shrink-0"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            Cart
          </Link>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 text-xs font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-3 border border-emerald-200">
              <Leaf className="w-3.5 h-3.5 text-emerald-600" />
              <span>Zero Food Waste • Restaurant Closing Offers</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-gray-900">
              Save Fresh Surplus Food Before Closing
            </h2>
            <p className="mt-2.5 text-base sm:text-lg text-gray-600 max-w-2xl">
              Grab delicious unsold dishes from multiple partner hotels at{' '}
              <span className="font-extrabold text-emerald-700">48%–59% OFF</span> right before kitchen closing time — great food at half price while fighting food waste.
            </p>
          </div>

          {/* Impact / Action Counter Box */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-white rounded-2xl px-4 py-3 shadow-sm border border-emerald-100 flex items-center gap-3">
              <div className="p-2 bg-emerald-100 text-emerald-700 rounded-xl">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                  Surplus Available Today
                </div>
                <div className="text-sm font-extrabold text-gray-900">
                  {totalPortionsAvailable} portions • ~{totalWastePotentialKg} kg food
                </div>
              </div>
            </div>

            {!isFullPage && (
              <Link
                to="/offers"
                className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-5 py-3.5 rounded-2xl shadow-md hover:shadow-lg transition-all"
              >
                <span>View All Offers</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>

        {/* Multi-Hotel Filter Bar */}
        <div className="mb-6">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-gray-500 mb-2.5">
            <Building2 className="w-4 h-4 text-emerald-600" />
            <span>Filter by Partner Hotel / Restaurant ({hotelNames.length - 1} hotels)</span>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {hotelNames.map((hotel) => {
              const active = selectedHotel === hotel;
              return (
                <button
                  key={hotel}
                  onClick={() => {
                    setSelectedHotel(hotel);
                    setSearchDish('');
                  }}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all border ${
                    active
                      ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-emerald-300 hover:bg-emerald-50/60'
                  }`}
                >
                  {hotel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Diet & Sort Controls (shown prominently on full page, compact on Home) */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div className="flex items-center gap-2">
            {[
              { key: 'all', label: 'All Deals' },
              { key: 'veg', label: '🟢 Pure Veg' },
              { key: 'nonveg', label: '🔴 Non-Veg' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setDietFilter(tab.key)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all border ${
                  dietFilter === tab.key
                    ? 'bg-gray-900 text-white border-gray-900'
                    : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {searchDish && (
              <button
                onClick={() => setSearchDish('')}
                className="px-3 py-1.5 rounded-full text-xs font-bold bg-orange-100 text-primary border border-orange-200 hover:bg-orange-200 transition-colors"
                title="Show all dishes"
              >
                Showing: "{searchDish}" ×
              </button>
            )}
            <span className="text-gray-500 font-semibold">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-gray-200 rounded-xl px-3 py-1.5 font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
            >
              <option value="closing">Closing Soonest</option>
              <option value="discount">Highest Discount</option>
              <option value="price">Lowest Price</option>
            </select>
          </div>
        </div>

        {/* Offer Cards Grid */}
        {filteredOffers.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center border border-gray-100 shadow-sm">
            <p className="text-base font-bold text-gray-800">No matching closing deals for this filter.</p>
            <button
              onClick={() => {
                setSelectedHotel('All Hotels');
                setDietFilter('all');
              }}
              className="mt-3 text-sm font-bold text-emerald-700 hover:underline"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredOffers.map((offer) => {
              const isAdded = addedFeedback[offer.id];
              const savings = Math.max(0, offer.originalPrice - offer.price);

              return (
                <div
                  key={offer.id}
                  className="bg-white rounded-3xl overflow-hidden shadow-soft hover:shadow-hover border border-gray-100 flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1"
                >
                  <div>
                    {/* Top Image & Badges */}
                    <div className="relative h-52 overflow-hidden bg-gray-100">
                      <img
                        src={offer.image}
                        alt={offer.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />

                      {/* Discount Pill */}
                      <div className="absolute top-3.5 left-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-black px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                        <Flame className="w-3.5 h-3.5 text-amber-300" />
                        <span>{offer.discountPercent}% OFF</span>
                      </div>

                      {/* Countdown Pill */}
                      <div className="absolute top-3.5 right-3.5 bg-gray-900/85 backdrop-blur-sm text-white text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1.5 shadow">
                        <Clock className="w-3 h-3 text-amber-400" />
                        <span>{formatCountdown(offer.minutesLeft)}</span>
                      </div>

                      {/* Bottom Overlay: Portions Left & Hotel Closing Time */}
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-3.5 flex items-center justify-between text-white">
                        <span className="text-[11px] font-extrabold bg-amber-500/90 text-gray-950 px-2.5 py-0.5 rounded-full">
                          Only {offer.portionsLeft} portions left
                        </span>
                        <span className="text-[11px] font-semibold text-white/95">
                          Closes {offer.closingTime}
                        </span>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-5">
                      {/* Hotel / Restaurant Header */}
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100 truncate">
                          <Building2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                          <span className="truncate">{offer.restaurant}</span>
                        </div>
                        <div className="flex items-center text-xs font-bold text-gray-700 flex-shrink-0">
                          <Star className="w-3.5 h-3.5 text-orange-500 fill-current mr-1" />
                          <span>{offer.rating}</span>
                        </div>
                      </div>

                      {/* Veg/Non-Veg + Dish Title */}
                      <div className="flex items-start gap-2 mt-2">
                        <span
                          className={`mt-1 w-4 h-4 rounded-sm border-2 flex items-center justify-center flex-shrink-0 ${
                            offer.isVeg ? 'border-emerald-600' : 'border-red-600'
                          }`}
                          title={offer.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
                        >
                          <span
                            className={`w-2 h-2 rounded-full ${
                              offer.isVeg ? 'bg-emerald-600' : 'bg-red-600'
                            }`}
                          />
                        </span>
                        <h3 className="text-lg font-extrabold text-gray-900 leading-snug group-hover:text-emerald-700 transition-colors">
                          {offer.name}
                        </h3>
                      </div>

                      <p className="text-xs text-gray-500 mt-2 line-clamp-2 leading-relaxed">
                        {offer.description}
                      </p>

                      {/* Eco Impact Badge */}
                      <div className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 bg-emerald-50/80 px-2.5 py-1 rounded-full">
                        <Leaf className="w-3 h-3" />
                        <span>Rescues ~{offer.wasteSavedKg} kg kitchen surplus</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer: Offer Price vs Original Price + Add Button */}
                  <div className="px-5 pb-5 pt-3 border-t border-gray-100 flex items-center justify-between gap-3">
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-black text-gray-900">
                          ₹{offer.price}
                        </span>
                        <span className="text-xs font-semibold text-gray-400 line-through">
                          ₹{offer.originalPrice}
                        </span>
                      </div>
                      <span className="text-[11px] font-extrabold text-emerald-600">
                        You save ₹{savings}
                      </span>
                    </div>

                    <button
                      onClick={() => handleAddOffer(offer)}
                      className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold flex items-center gap-1.5 transition-all shadow-sm ${
                        isAdded
                          ? 'bg-emerald-600 text-white scale-95'
                          : 'bg-primary hover:bg-primaryHover text-white hover:shadow-md'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" />
                          <span>Rescue Deal</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Mobile View All Button on Home */}
        {!isFullPage && (
          <div className="mt-8 text-center sm:hidden">
            <Link
              to="/offers"
              className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3.5 rounded-full w-full shadow-md transition-all"
            >
              <span>Explore All Closing Offers ({offers.length})</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default ClosingOffers;
