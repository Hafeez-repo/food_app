import React from 'react';
import { Link } from 'react-router-dom';

const categories = [
  { id: 1, name: 'Pizza', slug: 'pizza', image: '🍕' },
  { id: 2, name: 'Burger', slug: 'burger', image: '🍔' },
  { id: 3, name: 'Biryani & Indian', slug: 'indian', image: '🍛' },
  { id: 4, name: 'Chinese & Asian', slug: 'chinese', image: '🥡' },
  { id: 5, name: 'Rolls & Wraps', slug: 'rolls', image: '🌯' },
  { id: 6, name: 'South Indian', slug: 'south-indian', image: '🥞' },
  { id: 7, name: 'Desserts & Sweets', slug: 'desserts', image: '🍰' },
  { id: 8, name: 'Drinks & Shakes', slug: 'drinks', image: '🥤' },
];

const CategoryList = () => {
  return (
    <div id="categories" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Explore by Category
          </h2>
          <p className="mt-4 text-lg text-gray-500">Find exactly what you're craving for.</p>
        </div>
        
        <div className="grid grid-cols-2 gap-4 sm:gap-6 sm:grid-cols-4 lg:grid-cols-4">
          {categories.map((category) => {
            const slug = category.slug || encodeURIComponent(category.name.toLowerCase().trim());
            return (
              <Link
                key={category.id || category.name}
                to={`/category/${slug}`}
                className="group flex flex-col items-center justify-center p-6 sm:p-8 bg-white rounded-2xl shadow-sm hover:shadow-hover transition-all duration-300 cursor-pointer border border-gray-100 hover:border-primary/30 transform hover:-translate-y-1 text-center"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                  {category.image}
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 group-hover:text-primary transition-colors">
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

