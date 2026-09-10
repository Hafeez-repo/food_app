import React, { useState, useEffect } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import { 
  ArrowLeft, 
  Star, 
  Clock, 
  Plus, 
  Check, 
  ShoppingCart, 
  Flame, 
  Search,
  Filter,
  ChevronRight,
  X
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { getFallbackCategory } from '../data/foodData';

const Category = () => {
  const { categoryName } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart, cartItems } = useCart();
  
  const [categoryInfo, setCategoryInfo] = useState(null);
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all'); // all, veg, nonveg, popular
  const [cartFeedback, setCartFeedback] = useState({}); // itemId -> boolean
  const [toastMessage, setToastMessage] = useState(null);

  // Sync search query from URL query parameter (e.g. ?q=biryani)
  useEffect(() => {
    const urlQuery = searchParams.get('q') || searchParams.get('search') || '';
    if (urlQuery) {
      setSearchQuery(urlQuery);
    }
  }, [searchParams]);

  useEffect(() => {
    // Scroll to top when category changes
    window.scrollTo(0, 0);

    const slug = categoryName ? categoryName.toLowerCase().trim() : 'all';
    const categoryData = getFallbackCategory(slug);

    setCategoryInfo(categoryData);
    setFoods(categoryData.items || []);
    setLoading(false);
  }, [categoryName]);

  const handleAddToCart = (food) => {
    // Add item to global Cart Context
    addToCart({
      id: food.id,
      name: food.name,
      price: food.price,
      image: food.image,
      restaurant: food.category ? `${food.category} Kitchen` : (categoryInfo?.name ? `${categoryInfo.name} Kitchen` : 'Foodie Express'),
    });

    // Mark this item as added for interactive feedback
    setCartFeedback((prev) => ({ ...prev, [food.id]: true }));
    setToastMessage(`Added "${food.name}" to cart!`);

    setTimeout(() => {
      setCartFeedback((prev) => ({ ...prev, [food.id]: false }));
    }, 1800);

    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  const handleSearchChange = (val) => {
    setSearchQuery(val);
    if (val.trim()) {
      setSearchParams({ q: val.trim() }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  // Filter food items
  const filteredFoods = foods.filter((food) => {
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch = 
      !query ||
      food.name.toLowerCase().includes(query) ||
      (food.description && food.description.toLowerCase().includes(query)) ||
      (food.category && food.category.toLowerCase().includes(query)) ||
      (food.badge && food.badge.toLowerCase().includes(query));
    
    if (!matchesSearch) return false;

    if (selectedFilter === 'veg') return food.isVeg === true;
    if (selectedFilter === 'nonveg') return food.isVeg === false;
    if (selectedFilter === 'popular') return (food.rating && food.rating >= 4.8) || food.badge?.includes('Bestseller') || food.badge?.includes('Popular');
    
    return true;
  });

  // Quick category list for the pill switcher
  const quickCategories = [
    { slug: 'all', name: 'All Menu', icon: '🍽️' },
    { slug: 'pizza', name: 'Pizza', icon: '🍕' },
    { slug: 'burger', name: 'Burger', icon: '🍔' },
    { slug: 'indian', name: 'Biryani & Indian', icon: '🍛' },
    { slug: 'chinese', name: 'Chinese & Asian', icon: '🥡' },
    { slug: 'rolls', name: 'Rolls & Wraps', icon: '🌯' },
    { slug: 'south-indian', name: 'South Indian', icon: '🥞' },
    { slug: 'desserts', name: 'Desserts & Sweets', icon: '🍰' },
    { slug: 'drinks', name: 'Drinks & Shakes', icon: '🥤' }
  ];

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center py-20">
        <div className="animate-spin rounded-full h-14 w-14 border-4 border-primary border-t-transparent"></div>
        <p className="mt-4 text-gray-600 font-medium text-lg animate-pulse">Loading delicious food...</p>
      </div>
    );
  }

  const currentSlug = categoryName ? categoryName.toLowerCase().trim() : 'all';

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-gray-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 transition-all duration-300 animate-bounce">
          <div className="bg-primary p-1.5 rounded-full">
            <Check className="w-4 h-4 text-white" />
          </div>
          <span className="font-semibold text-sm">{toastMessage}</span>
          <Link
            to="/cart"
            className="ml-2 bg-primary/20 hover:bg-primary/40 text-orange-200 px-3 py-1 rounded-lg text-xs font-bold transition-colors"
          >
            View Cart
          </Link>
        </div>
      )}

      {/* Category Hero Banner */}
      <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10 mix-blend-multiply pointer-events-none" />
        
        {/* Background decorative circles */}
        <div className="absolute -right-16 -top-16 w-80 h-80 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute left-1/3 -bottom-20 w-60 h-60 bg-amber-400/20 rounded-full blur-xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-4xl sm:text-5xl drop-shadow-md bg-white/20 p-2.5 rounded-2xl backdrop-blur-sm">
                  {categoryInfo?.icon || '🍽️'}
                </span>
                <div>
                  <span className="inline-block bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-1 backdrop-blur-sm">
                    {categoryInfo?.name || 'Category'} Menu
                  </span>
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight drop-shadow-sm">
                    {categoryInfo?.name || 'Delicious Foods'}
                  </h1>
                </div>
              </div>
              <p className="text-orange-50 text-sm sm:text-base max-w-2xl font-medium leading-relaxed drop-shadow-sm">
                {categoryInfo?.description || 'Explore our hand-crafted, chef-curated selection of fresh and delicious foods.'}
              </p>
            </div>

            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm px-5 py-2.5 rounded-full font-semibold text-sm transition-all border border-white/20 shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </div>

          {/* Quick Category Switcher Pills */}
          <div className="mt-8 pt-6 border-t border-white/20">
            <div className="text-xs font-bold uppercase tracking-wider text-orange-100 mb-3">
              Explore Other Categories:
            </div>
            <div className="flex flex-wrap gap-2">
              {quickCategories.map((cat) => {
                const isActive = currentSlug === cat.slug;
                return (
                  <Link
                    key={cat.slug}
                    to={cat.slug === 'all' ? '/category/all' : `/category/${cat.slug}`}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? 'bg-white text-primary shadow-md scale-105'
                        : 'bg-white/15 text-white hover:bg-white/25 border border-white/20'
                    }`}
                  >
                    <span>{cat.icon}</span>
                    <span>{cat.name}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Controls: Search and Filter Tabs */}
        <div className="bg-white rounded-3xl p-4 sm:p-6 shadow-sm border border-gray-100 mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Search Input */}
          <div className="relative w-full md:w-96">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder={`Search in ${categoryInfo?.name || 'menu'} (e.g. Biryani, Pizza)...`}
              className="w-full pl-10 pr-10 py-2.5 bg-gray-50 border border-gray-200 rounded-full text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => handleSearchChange('')}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 flex-wrap w-full md:w-auto justify-start md:justify-end">
            <button
              onClick={() => setSelectedFilter('all')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                selectedFilter === 'all'
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              All Items ({foods.length})
            </button>
            <button
              onClick={() => setSelectedFilter('veg')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                selectedFilter === 'veg'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              Pure Veg
            </button>
            <button
              onClick={() => setSelectedFilter('nonveg')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                selectedFilter === 'nonveg'
                  ? 'bg-red-600 text-white shadow-sm'
                  : 'bg-red-50 text-red-700 hover:bg-red-100'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
              Non-Veg
            </button>
            <button
              onClick={() => setSelectedFilter('popular')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                selectedFilter === 'popular'
                  ? 'bg-amber-500 text-white shadow-sm'
                  : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              Bestsellers
            </button>
          </div>
        </div>

        {/* Search / Filter Result Header */}
        {searchQuery && (
          <div className="flex items-center justify-between mb-6 bg-orange-50 border border-orange-200/60 rounded-2xl px-5 py-3">
            <p className="text-sm font-semibold text-gray-700">
              Showing results for "<span className="text-primary font-bold">{searchQuery}</span>" ({filteredFoods.length} items found)
            </p>
            <button
              onClick={() => handleSearchChange('')}
              className="text-xs text-primary font-bold hover:underline"
            >
              Clear Search
            </button>
          </div>
        )}

        {/* Food Items Grid */}
        {filteredFoods.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {filteredFoods.map((food) => {
              const isAdded = cartFeedback[food.id];

              return (
                <div
                  key={food.id}
                  className="bg-white rounded-3xl overflow-hidden shadow-soft hover:shadow-hover border border-gray-100 transition-all duration-300 flex flex-col group transform hover:-translate-y-1"
                >
                  {/* Image Container */}
                  <div className="relative h-48 sm:h-52 overflow-hidden bg-gray-100">
                    <img
                      src={food.image}
                      alt={food.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Veg / Non-Veg Indicator Badge */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <div className={`w-5 h-5 rounded-md flex items-center justify-center p-0.5 bg-white/95 shadow-sm backdrop-blur-sm border ${
                        food.isVeg ? 'border-emerald-600' : 'border-red-600'
                      }`}>
                        <div className={`w-2.5 h-2.5 rounded-full ${
                          food.isVeg ? 'bg-emerald-600' : 'bg-red-600'
                        }`} />
                      </div>

                      {food.category && (
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-black/60 text-white backdrop-blur-sm">
                          {food.category}
                        </span>
                      )}
                    </div>

                    {/* Rating Badge */}
                    <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center shadow-sm">
                      <Star className="h-3.5 w-3.5 text-orange-500 fill-current" />
                      <span className="ml-1 text-xs font-bold text-gray-900">{food.rating || 4.8}</span>
                      {food.reviews && (
                        <span className="ml-1 text-[10px] text-gray-400">({food.reviews})</span>
                      )}
                    </div>

                    {/* Special Badge (e.g. Chef's Special, Bestseller) */}
                    {food.badge && (
                      <div className="absolute bottom-3 left-3">
                        <span
                          className={`text-xs font-bold px-2.5 py-0.5 rounded-full shadow-sm backdrop-blur-md ${
                            food.badge.includes('🔥') || food.badge === 'Bestseller'
                              ? 'bg-red-500/90 text-white'
                              : 'bg-primary/90 text-white'
                          }`}
                        >
                          {food.badge}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Body Info */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-primary transition-colors line-clamp-1 mb-1">
                        {food.name}
                      </h3>
                      <p className="text-gray-500 text-xs sm:text-sm leading-relaxed line-clamp-2 mb-3">
                        {food.description}
                      </p>
                    </div>

                    <div>
                      {/* Prep Time & Free delivery row */}
                      {food.prepTime && (
                        <div className="flex items-center gap-3 text-xs text-gray-400 mb-4 pb-3 border-b border-gray-100">
                          <div className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{food.prepTime}</span>
                          </div>
                          <span>•</span>
                          <span className="text-emerald-600 font-medium">Free Delivery</span>
                        </div>
                      )}

                      {/* Price and Add to Cart Action */}
                      <div className="flex items-center justify-between pt-1">
                        <div>
                          <span className="text-[11px] text-gray-400 block font-medium uppercase">Price</span>
                          <span className="text-xl font-extrabold text-gray-900">
                            ₹{typeof food.price === 'number' ? (Number.isInteger(food.price) ? food.price : food.price.toFixed(2)) : food.price}
                          </span>
                        </div>

                        <button
                          onClick={() => handleAddToCart(food)}
                          className={`flex items-center gap-1.5 px-4 py-2.5 rounded-full font-bold text-xs sm:text-sm transition-all duration-300 shadow-sm ${
                            isAdded
                              ? 'bg-emerald-600 text-white scale-95 shadow-emerald-200'
                              : 'bg-primary hover:bg-primaryHover text-white hover:shadow-md transform hover:-translate-y-0.5'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-4 h-4" />
                              <span>Added!</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-4 h-4" />
                              <span>
                                {cartItems.find((ci) => ci.id === food.id)
                                  ? `Add (${cartItems.find((ci) => ci.id === food.id).quantity})`
                                  : 'Add to Cart'}
                              </span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 max-w-lg mx-auto my-8">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No items found</h3>
            <p className="text-gray-500 text-sm mb-6">
              We couldn't find any dishes matching "{searchQuery}". Try adjusting your search or clearing the filter.
            </p>
            <button
              onClick={() => {
                handleSearchChange('');
                setSelectedFilter('all');
              }}
              className="bg-primary hover:bg-primaryHover text-white px-6 py-2.5 rounded-full font-bold text-sm transition-colors shadow-sm"
            >
              Show All Dishes
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Category;
