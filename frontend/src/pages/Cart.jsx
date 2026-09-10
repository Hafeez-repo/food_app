import React from 'react';
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, clearCart, subtotal } = useCart();

  const deliveryFee = cartItems.length > 0 ? 49 : 0;
  const taxes = subtotal * 0.05;
  const total = subtotal + deliveryFee + taxes;

  if (cartItems.length === 0) {
    return (
      <div className="bg-gray-50 min-h-[80vh] py-16 flex items-center justify-center">
        <div className="max-w-md w-full mx-auto px-4 text-center">
          <div className="w-24 h-24 bg-orange-100 text-primary rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm text-4xl">
            🛒
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-3">Your cart is empty</h2>
          <p className="text-gray-500 mb-8 leading-relaxed">
            Looks like you haven't added any delicious food yet. Explore our top categories and treat yourself!
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center px-6 py-3.5 bg-primary hover:bg-primaryHover text-white font-bold rounded-full shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
            >
              <ShoppingBag className="w-5 h-5 mr-2" />
              Explore Menu
            </Link>
            <Link
              to="/#categories"
              className="inline-flex items-center justify-center px-6 py-3.5 bg-white hover:bg-gray-100 text-gray-700 font-bold rounded-full border border-gray-200 transition-all"
            >
              Browse Categories
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-[80vh] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">Your Cart</h1>
            <p className="text-gray-500 text-sm mt-1">
              {cartItems.reduce((acc, item) => acc + item.quantity, 0)} items in your order
            </p>
          </div>
          <button
            onClick={clearCart}
            className="text-xs text-red-500 hover:text-red-700 font-semibold px-3 py-1.5 rounded-full hover:bg-red-50 transition-colors"
          >
            Clear Cart
          </button>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="flex-1">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <ul className="divide-y divide-gray-100">
                {cartItems.map((item) => (
                  <li key={item.id} className="p-6 flex flex-col sm:flex-row gap-6">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-24 h-24 object-cover rounded-2xl bg-gray-100" 
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
                          <p className="text-sm text-gray-500 font-medium">{item.restaurant}</p>
                        </div>
                        <p className="text-lg font-bold text-primary">
                          ₹{(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                      <div className="flex justify-between items-center mt-4">
                        <div className="flex items-center gap-3 bg-gray-50 rounded-full px-3 py-1 border border-gray-200">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="text-gray-500 hover:text-primary transition-colors p-1"
                            title="Decrease quantity"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="font-semibold text-gray-900 w-4 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="text-gray-500 hover:text-primary transition-colors p-1"
                            title="Increase quantity"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-xs text-gray-400 font-medium">
                            ₹{typeof item.price === 'number' ? item.price.toFixed(2) : item.price} each
                          </span>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-500 hover:text-red-600 transition-colors p-2.5 bg-red-50 rounded-full hover:bg-red-100"
                            title="Remove item"
                          >
                            <Trash2 className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 mt-6 text-primary font-semibold hover:text-primaryHover transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Continue Shopping
            </Link>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-96">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 sticky top-28">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-8 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-medium">₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Fee</span>
                  <span className="font-medium">₹{deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>GST & Taxes (5%)</span>
                  <span className="font-medium">₹{taxes.toFixed(2)}</span>
                </div>
                <div className="pt-6 mt-4 border-t border-gray-100 flex justify-between items-center">
                  <span className="text-base font-bold text-gray-900">Total</span>
                  <span className="text-2xl font-black text-primary">₹{total.toFixed(2)}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="w-full bg-primary hover:bg-primaryHover text-white font-semibold py-4 rounded-full flex items-center justify-center gap-2 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                Proceed to Checkout
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
