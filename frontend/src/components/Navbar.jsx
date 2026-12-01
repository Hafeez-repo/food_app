import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, User, X, ChevronRight, ChevronDown, Star, Plus, Check, LogOut, Package } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { searchFoodAndRestaurants } from '../data/foodData';

const Navbar = () => {
  const { totalItemsCount, addToCart } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    setUserDropdownOpen(false);
    logout();
    navigate('/');
  };

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState({ foods: [], categories: [], restaurants: [], totalMatches: 0 });
  const [isOpen, setIsOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [addedItemFeedback, setAddedItemFeedback] = useState({});

  const searchContainerRef = useRef(null);
  const mobileSearchContainerRef = useRef(null);
  const userDropdownRef = useRef(null);
  const mobileUserDropdownRef = useRef(null);

  // Perform live search when searchQuery changes
  useEffect(() => {
    if (searchQuery.trim().length > 0) {
      const results = searchFoodAndRestaurants(searchQuery);
      setSearchResults(results);
      setIsOpen(true);
    } else {
      setSearchResults({ foods: [], categories: [], restaurants: [], totalMatches: 0 });
      setIsOpen(false);
    }
  }, [searchQuery]);

  // Close search and user dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target) &&
        mobileSearchContainerRef.current &&
        !mobileSearchContainerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }

      if (
        userDropdownRef.current &&
        !userDropdownRef.current.contains(event.target) &&
        mobileUserDropdownRef.current &&
        !mobileUserDropdownRef.current.contains(event.target)
      ) {
        setUserDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsOpen(false);
    navigate(`/category/all?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  const handleQuickAdd = (food, e) => {
    e.stopPropagation();
    e.preventDefault();
    addToCart({
      id: food.id,
      name: food.name,
      price: food.price,
      image: food.image,
      restaurant: food.category ? `${food.category} Kitchen` : 'Foodie Express',
    });

    setAddedItemFeedback((prev) => ({ ...prev, [food.id]: true }));
    setTimeout(() => {
      setAddedItemFeedback((prev) => ({ ...prev, [food.id]: false }));
    }, 1500);
  };

  const handleSelectFood = (food) => {
    setIsOpen(false);
    setSearchQuery('');
    navigate(`/category/${food.categorySlug || 'all'}?q=${encodeURIComponent(food.name)}`);
  };

  const handleSelectCategory = (cat) => {
    setIsOpen(false);
    setSearchQuery('');
    navigate(`/category/${cat.slug}`);
  };

  const handleSelectRestaurant = () => {
    setIsOpen(false);
    setSearchQuery('');
    navigate('/#restaurants');
    const el = document.getElementById('restaurants');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Render search dropdown overlay
  const renderSearchDropdown = () => {
    if (!isOpen || !searchQuery.trim()) return null;

    const hasResults = searchResults.totalMatches > 0;

    return (
      <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden z-50 animate-fade-in max-h-[80vh] sm:max-h-[550px] overflow-y-auto">
        {hasResults ? (
          <div className="p-3 sm:p-4 space-y-4">
            {/* Category matches */}
            {searchResults.categories.length > 0 && (
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-gray-400 px-3 mb-2">
                  Categories
                </div>
                <div className="flex flex-wrap gap-2 px-2">
                  {searchResults.categories.map((cat) => (
                    <button
                      key={cat.slug}
                      onClick={() => handleSelectCategory(cat)}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-50 hover:bg-orange-100 text-primary text-xs font-bold transition-colors"
                    >
                      <span>{cat.icon}</span>
                      <span>{cat.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Food Items */}
            {searchResults.foods.length > 0 && (
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-gray-400 px-3 mb-2">
                  Dishes & Items
                </div>
                <div className="divide-y divide-gray-50">
                  {searchResults.foods.map((food) => (
                    <div
                      key={food.id}
                      onClick={() => handleSelectFood(food)}
                      className="flex items-center justify-between p-2.5 sm:p-3 rounded-2xl hover:bg-gray-50 cursor-pointer transition-colors group"
                    >
                      <div className="flex items-center gap-3 min-w-0 pr-2">
                        <img
                          src={food.image}
                          alt={food.name}
                          className="w-12 h-12 rounded-xl object-cover bg-gray-100 flex-shrink-0"
                        />
                        <div className="min-w-0">
                          <h4 className="text-xs sm:text-sm font-bold text-gray-900 truncate group-hover:text-primary transition-colors">
                            {food.name}
                          </h4>
                          <div className="flex items-center gap-2 text-[11px] text-gray-500 mt-0.5">
                            <span className="font-semibold text-primary">₹{typeof food.price === 'number' ? (Number.isInteger(food.price) ? food.price : food.price.toFixed(2)) : food.price}</span>
                            <span>•</span>
                            <span className="text-gray-400">{food.category}</span>
                            {food.isVeg && (
                              <span className="text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.2 rounded text-[10px]">
                                Veg
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={(e) => handleQuickAdd(food, e)}
                        className={`p-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1 flex-shrink-0 ${
                          addedItemFeedback[food.id]
                            ? 'bg-emerald-600 text-white shadow-sm'
                            : 'bg-orange-50 text-primary hover:bg-primary hover:text-white'
                        }`}
                        title="Add to cart"
                      >
                        {addedItemFeedback[food.id] ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline text-[11px]">Added</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline text-[11px]">Add</span>
                          </>
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Restaurant Matches */}
            {searchResults.restaurants.length > 0 && (
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-gray-400 px-3 mb-2">
                  Restaurants
                </div>
                <div className="space-y-1">
                  {searchResults.restaurants.map((res) => (
                    <div
                      key={res.id}
                      onClick={handleSelectRestaurant}
                      className="flex items-center justify-between p-2.5 sm:p-3 rounded-2xl hover:bg-gray-50 cursor-pointer transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={res.image}
                          alt={res.name}
                          className="w-10 h-10 rounded-xl object-cover"
                        />
                        <div>
                          <h4 className="text-xs sm:text-sm font-bold text-gray-900 group-hover:text-primary transition-colors">
                            {res.name}
                          </h4>
                          <p className="text-[11px] text-gray-400">{res.cuisine}</p>
                        </div>
                      </div>
                      <div className="flex items-center text-xs font-bold text-gray-700 bg-gray-50 px-2.5 py-1 rounded-full">
                        <Star className="w-3 h-3 text-orange-500 fill-current mr-1" />
                        <span>{res.rating}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* View all button */}
            <button
              onClick={handleSearchSubmit}
              className="w-full py-3 bg-primary hover:bg-primaryHover text-white rounded-2xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-colors shadow-sm"
            >
              <span>View all dishes matching "{searchQuery}"</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="p-8 text-center text-gray-500">
            <div className="text-3xl mb-2">🔍</div>
            <p className="text-sm font-bold text-gray-800">No matching dishes found</p>
            <p className="text-xs text-gray-400 mt-1">
              Try searching for "Biryani", "Pizza", "Burger", "Dosa", or "Cake"
            </p>
          </div>
        )}
      </div>
    );
  };

  return (
    <nav className="bg-white/90 backdrop-blur-md shadow-soft sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link
              to="/"
              className="text-2xl font-extrabold text-primary flex items-center gap-2 hover:scale-105 transition-transform"
            >
              <span className="text-3xl">🍔</span> FoodieExpress
            </Link>
          </div>

          {/* Search Bar (Desktop) */}
          <div ref={searchContainerRef} className="hidden md:flex flex-1 max-w-xl mx-8 relative">
            <form onSubmit={handleSearchSubmit} className="w-full">
              <div className="relative w-full group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400 group-focus-within:text-primary transition-colors" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => {
                    if (searchQuery.trim().length > 0) setIsOpen(true);
                  }}
                  className="block w-full pl-11 pr-10 py-3 border border-gray-200 rounded-full leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300 text-sm"
                  placeholder="Search for restaurants, cuisines, or dishes (e.g. Biryani, Pizza)..."
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setIsOpen(false);
                    }}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </form>

            {renderSearchDropdown()}
          </div>

          {/* Navigation Items */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <Link
              to="/offers"
              className="inline-flex items-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-extrabold transition-colors px-2.5 sm:px-3 py-1.5 rounded-full whitespace-nowrap"
              title="Closing-hour surplus food deals to reduce waste"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Offers</span>
            </Link>

            <Link
              to="/budget"
              className="hidden md:inline-flex items-center gap-1 bg-orange-50 hover:bg-orange-100 text-primary border border-orange-200 text-xs font-extrabold transition-colors px-3 py-1.5 rounded-full whitespace-nowrap"
              title="Under ₹99, ₹149, ₹199 Budget Foods"
            >
              <span>Under ₹99</span>
            </Link>

            <Link
              to="/midnight"
              className="hidden lg:inline-flex items-center gap-1 bg-slate-900 hover:bg-indigo-950 text-amber-300 text-xs font-extrabold transition-colors px-3 py-1.5 rounded-full whitespace-nowrap"
              title="Midnight Cravings Late-Night Collection"
            >
              <span>🌙 Midnight</span>
            </Link>

            <Link
              to="/category/all"
              className="hidden xl:inline-flex text-gray-600 hover:text-primary text-sm font-semibold transition-colors px-2 py-1 whitespace-nowrap"
            >
              Explore Menu
            </Link>

            <Link
              to="/cart"
              className="text-gray-600 hover:text-primary transition-colors relative p-2 group"
              title="Shopping Cart"
            >
              <ShoppingCart className="h-6 w-6 group-hover:scale-110 transition-transform" />
              {totalItemsCount > 0 ? (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-extrabold leading-none text-white transform translate-x-1/3 -translate-y-1/3 bg-primary rounded-full shadow-md animate-pulse">
                  {totalItemsCount > 99 ? '99+' : totalItemsCount}
                </span>
              ) : (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center min-w-[18px] h-4.5 px-1 text-[11px] font-bold leading-none text-white/80 transform translate-x-1/3 -translate-y-1/3 bg-gray-400 rounded-full">
                  0
                </span>
              )}
            </Link>

            {user ? (
              <>
                {/* Desktop: Account avatar + dropdown */}
                <div ref={userDropdownRef} className="hidden sm:block relative">
                  <button
                    onClick={() => setUserDropdownOpen((prev) => !prev)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-full border-2 transition-all duration-200 select-none ${
                      userDropdownOpen
                        ? 'border-primary bg-orange-50 shadow-sm'
                        : 'border-transparent hover:border-orange-200 hover:bg-orange-50'
                    }`}
                    title={user.name}
                  >
                    {/* Avatar circle with initial */}
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-amber-400 flex items-center justify-center text-white font-black text-sm shadow-sm flex-shrink-0 uppercase">
                      {user.name.charAt(0)}
                    </div>
                    <span className="text-sm font-bold text-gray-800 max-w-[90px] truncate hidden lg:block">
                      {user.name.split(' ')[0]}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${userDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Dropdown menu */}
                  {userDropdownOpen && (
                    <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50 animate-fade-in">
                      {/* User info header */}
                      <div className="px-4 py-3 bg-gradient-to-br from-orange-50 to-amber-50 border-b border-orange-100">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-amber-400 flex items-center justify-center text-white font-black text-base shadow uppercase flex-shrink-0">
                            {user.name.charAt(0)}
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-extrabold text-gray-900 truncate">{user.name}</p>
                            <p className="text-xs text-gray-500 truncate">{user.email}</p>
                          </div>
                        </div>
                      </div>

                      {/* Menu items */}
                      <div className="p-1.5">
                        <Link
                          to="/orders"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-3 w-full px-3 py-2.5 text-sm font-semibold text-gray-700 hover:text-primary hover:bg-orange-50 rounded-xl transition-colors"
                        >
                          <Package className="w-4 h-4 text-gray-400" />
                          My Orders
                        </Link>
                        <div className="h-px bg-gray-100 my-1" />
                        <button
                          onClick={handleLogout}
                          className="flex items-center gap-3 w-full px-3 py-2.5 text-sm font-semibold text-red-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                        >
                          <LogOut className="w-4 h-4" />
                          Log out
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Mobile: avatar icon + dropdown */}
                <div ref={mobileUserDropdownRef} className="sm:hidden relative">
                  <button
                    onClick={() => setUserDropdownOpen((prev) => !prev)}
                    className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-500 to-amber-400 flex items-center justify-center text-white font-black text-sm shadow uppercase"
                    title={user.name}
                  >
                    {user.name.charAt(0)}
                  </button>

                  {userDropdownOpen && (
                    <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50 animate-fade-in">
                      <div className="px-4 py-3 bg-gradient-to-br from-orange-50 to-amber-50 border-b border-orange-100">
                        <p className="text-sm font-extrabold text-gray-900 truncate">{user.name.split(' ')[0]}</p>
                        <p className="text-xs text-gray-500 truncate">{user.email}</p>
                      </div>
                      <div className="p-1.5">
                        <Link
                          to="/orders"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-3 w-full px-3 py-2.5 text-sm font-semibold text-gray-700 hover:text-primary hover:bg-orange-50 rounded-xl transition-colors"
                        >
                          <Package className="w-4 h-4 text-gray-400" />
                          My Orders
                        </Link>
                        <div className="h-px bg-gray-100 my-1" />
                        <button
                          onClick={handleLogout}
                          className="flex items-center gap-3 w-full px-3 py-2.5 text-sm font-semibold text-red-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                        >
                          <LogOut className="w-4 h-4" />
                          Log out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="hidden sm:flex items-center space-x-3">
                <Link
                  to="/login"
                  className="text-gray-600 hover:text-primary px-3 py-2 text-sm font-semibold transition-colors"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  className="bg-primary text-white hover:bg-primaryHover px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                >
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile guest icon */}
            {!user && (
              <div className="sm:hidden flex items-center">
                <Link to="/login" className="text-gray-600 hover:text-primary p-2">
                  <User className="h-6 w-6" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Search - Visible only on small screens */}
      <div ref={mobileSearchContainerRef} className="md:hidden px-4 pb-4 relative">
        <form onSubmit={handleSearchSubmit}>
          <div className="relative w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => {
                if (searchQuery.trim().length > 0) setIsOpen(true);
              }}
              className="block w-full pl-10 pr-9 py-2.5 border border-gray-200 rounded-full leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
              placeholder="Search dishes, biryani, pizza..."
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setIsOpen(false);
                }}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </form>

        {renderSearchDropdown()}
      </div>
    </nav>
  );
};

export default Navbar;
