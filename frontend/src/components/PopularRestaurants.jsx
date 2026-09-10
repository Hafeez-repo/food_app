import React from 'react';
import { Star, Clock, ChevronRight } from 'lucide-react';
import { RESTAURANTS_DATA } from '../data/foodData';

const PopularRestaurants = () => {
  const restaurants = RESTAURANTS_DATA;

  return (
    <div id="restaurants" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Popular Restaurants
            </h2>
            <p className="mt-3 text-lg text-gray-500">Top rated places near you</p>
          </div>
          <button className="text-primary font-semibold hover:text-primaryHover hidden sm:flex items-center group transition-colors">
            View all
            <ChevronRight className="ml-1 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        
        <div className="grid grid-cols-1 gap-8 sm:gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {restaurants.map((restaurant) => (
            <div key={restaurant.id} className="bg-white rounded-3xl overflow-hidden shadow-soft hover:shadow-hover transition-all duration-300 cursor-pointer border border-gray-100 group transform hover:-translate-y-1">
              <div className="relative h-56 overflow-hidden">
                <img
                  src={restaurant.image}
                  alt={restaurant.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center shadow-sm">
                   <Star className="h-4 w-4 text-orange-500 fill-current" />
                   <span className="ml-1.5 text-sm font-bold text-gray-900">{restaurant.rating}</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">{restaurant.name}</h3>
                <p className="text-gray-500 text-sm font-medium mb-4">{restaurant.cuisine}</p>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center text-gray-500 bg-gray-50 px-3 py-1.5 rounded-full">
                    <Clock className="h-4 w-4 mr-1.5 text-gray-400" />
                    <span className="text-sm font-medium">{restaurant.deliveryTime}</span>
                  </div>
                  <span className="text-xs font-bold text-primary bg-orange-50 px-3 py-1.5 rounded-full">
                    {restaurant.priceForTwo || 'Free delivery'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center sm:hidden">
           <button className="text-primary font-semibold bg-orange-50 hover:bg-orange-100 px-6 py-3 rounded-full w-full transition-colors flex items-center justify-center">
            View all restaurants
            <ChevronRight className="ml-1 h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PopularRestaurants;
