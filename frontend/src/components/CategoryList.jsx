import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { categoriesApi } from '../services/api';

// Curated high-res circular plate / dish photos matching the user's reference style
export const DEFAULT_CATEGORY_IMAGES = [
  {
    id: 1,
    name: 'Pizzas',
    slug: 'pizza',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=350&q=80',
    plateColor: 'from-amber-700/20 to-amber-900/40',
  },
  {
    id: 2,
    name: 'Burger',
    slug: 'burger',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=350&q=80',
    plateColor: 'from-orange-700/20 to-amber-900/40',
  },
  {
    id: 3,
    name: 'Biryani & Indian',
    slug: 'indian',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=350&q=80',
    plateColor: 'from-amber-800/20 to-yellow-900/40',
  },
  {
    id: 4,
    name: 'Chinese & Asian',
    slug: 'chinese',
    image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=350&q=80',
    plateColor: 'from-red-800/20 to-amber-900/40',
  },
  {
    id: 5,
    name: 'Shawarma & Rolls',
    slug: 'rolls',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=350&q=80',
    plateColor: 'from-amber-700/20 to-orange-900/40',
  },
  {
    id: 6,
    name: 'Dosa & South Indian',
    slug: 'south-indian',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=350&q=80',
    plateColor: 'from-yellow-800/20 to-amber-900/40',
  },
  {
    id: 7,
    name: 'Cakes & Desserts',
    slug: 'desserts',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=350&q=80',
    plateColor: 'from-pink-800/20 to-purple-900/40',
  },
  {
    id: 8,
    name: 'Juice & Shakes',
    slug: 'drinks',
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=350&q=80',
    plateColor: 'from-orange-800/20 to-amber-900/40',
  },
  {
    id: 9,
    name: 'Snacks & Chaat',
    slug: 'snacks',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=350&q=80',
    plateColor: 'from-amber-700/20 to-red-900/40',
  },
  {
    id: 10,
    name: 'Arabian & Grill',
    slug: 'arabian',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=350&q=80',
    plateColor: 'from-orange-900/20 to-amber-900/40',
  },
];

const CategoryList = () => {
  const [categories, setCategories] = useState(DEFAULT_CATEGORY_IMAGES);

  useEffect(() => {
    // Optionally fetch dynamic categories from API and merge images
    categoriesApi
      .getAll()
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const merged = data.map((cat, idx) => {
            const fallback = DEFAULT_CATEGORY_IMAGES.find((d) => d.slug === cat.slug) || DEFAULT_CATEGORY_IMAGES[idx % DEFAULT_CATEGORY_IMAGES.length];
            return {
              ...cat,
              image: (cat.image && cat.image.startsWith('http')) ? cat.image : fallback.image,
            };
          });
          setCategories(merged);
        }
      })
      .catch(() => {
        // Fallback to static list
        setCategories(DEFAULT_CATEGORY_IMAGES);
      });
  }, []);

  return (
    <div id="categories" className="py-14 bg-gradient-to-b from-white via-orange-50/20 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="inline-block px-3 py-1 bg-orange-100 text-primary font-bold text-xs uppercase tracking-wider rounded-full mb-2">
            Delicious Variety
          </span>
          <h2 className="text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">
            Inspiration for your first order
          </h2>
          <p className="mt-2 text-sm sm:text-base text-gray-500">
            Explore authentic food categories prepared fresh by top chefs
          </p>
        </div>

        {/* Circular food dish grid */}
        <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-4 sm:gap-5">
          {categories.map((category) => {
            const slug = category.slug || encodeURIComponent(category.name.toLowerCase().trim());
            return (
              <Link
                key={category.id || category.name}
                to={`/category/${slug}`}
                className="group flex flex-col items-center cursor-pointer text-center transition-transform duration-300 transform hover:-translate-y-1.5 focus:outline-none"
              >
                {/* Circular Dish / Platter with realistic brass/bronze rim shadow effect */}
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 bg-gradient-to-br from-amber-200 via-amber-700 to-amber-900 shadow-lg group-hover:shadow-2xl transition-all duration-300">
                  {/* Inner plate well */}
                  <div className="w-full h-full rounded-full overflow-hidden bg-white p-0.5 relative shadow-inner">
                    <img
                      src={category.image}
                      alt={category.name}
                      loading="lazy"
                      className="w-full h-full object-cover rounded-full group-hover:scale-110 group-hover:rotate-6 transition-all duration-500"
                    />
                    {/* Subtle dish gloss sheen */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-black/10 via-transparent to-white/30 pointer-events-none" />
                  </div>
                </div>

                {/* Clean label below */}
                <h3 className="mt-3 text-xs sm:text-sm font-bold text-gray-800 group-hover:text-primary transition-colors tracking-tight line-clamp-1">
                  {category.name}
                </h3>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CategoryList;
