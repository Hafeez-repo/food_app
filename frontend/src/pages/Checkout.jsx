import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  CheckCircle, 
  CreditCard, 
  MapPin, 
  Phone, 
  User, 
  Truck, 
  ShieldCheck, 
  Clock, 
  ShoppingBag,
  Banknote,
  ChevronRight
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { ordersApi } from '../services/api';

const Checkout = () => {
  const { cartItems, subtotal, clearCart } = useCart();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    deliveryNotes: '',
    paymentMethod: 'card', // 'card', 'cash', 'upi'
    cardNumber: '',
    cardExp: '',
    cardCvc: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [orderPlaced, setOrderPlaced] = useState(null);

  const deliveryFee = cartItems.length > 0 ? 49 : 0;
  const taxes = subtotal * 0.05;
  const total = subtotal + deliveryFee + taxes;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (cartItems.length === 0 || isSubmitting) return;

    setIsSubmitting(true);
    setError(null);

    const fullAddress = formData.city
      ? `${formData.address}, ${formData.city}${formData.postalCode ? ' - ' + formData.postalCode : ''}`
      : formData.address;

    const customerDetails = {
      customer_name: formData.fullName.trim() || user?.name || 'Valued Customer',
      customer_email: formData.email.trim() || user?.email || '',
      customer_address: fullAddress.trim() || 'Not Provided',
      customer_phone: formData.phone.trim() || 'Not Provided',
      delivery_notes: formData.deliveryNotes.trim(),
      payment_method: formData.paymentMethod,
    };

    // 1. Cash on Delivery Flow
    if (formData.paymentMethod === 'cash') {
      try {
        const response = await ordersApi.create(customerDetails);
        const realOrderId = response.order_number || (
          response.order_id
            ? `FE-${response.order_id.toString().padStart(6, '0')}`
            : `FE-${Math.floor(100000 + Math.random() * 900000)}`
        );
        const orderSummary = {
          orderId: realOrderId,
          orderNumericId: response.order_id,
          items: [...cartItems],
          total: total,
          customer: { ...formData },
          date: new Date().toLocaleString(),
          estimatedDelivery: '30-40 mins',
        };
        setOrderPlaced(orderSummary);
        clearCart();
      } catch (err) {
        console.error('Order placement failed:', err);
        setError(err.response?.data?.detail || err.message || 'Failed to place order. Please try again.');
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    // 2. Razorpay Flow (Card / UPI / GPay / NetBanking)
    try {
      if (typeof window.Razorpay === 'undefined') {
        throw new Error('Razorpay SDK failed to load. Please check your internet connection.');
      }

      // Step A: Create Order on Razorpay via backend
      const rzpOrder = await ordersApi.createRazorpayOrder(total);

      // Step B: Configure Razorpay Checkout options
      const options = {
        key: rzpOrder.key_id,
        amount: rzpOrder.amount,
        currency: rzpOrder.currency || 'INR',
        name: 'FoodieExpress',
        description: `Order Checkout - ₹${total.toFixed(2)}`,
        order_id: rzpOrder.razorpay_order_id,
        prefill: {
          name: customerDetails.customer_name,
          email: customerDetails.customer_email,
          contact: customerDetails.customer_phone,
        },
        theme: {
          color: '#EA580C', // FoodieExpress Brand Orange
        },
        modal: {
          ondismiss: function () {
            setIsSubmitting(false);
          },
        },
        handler: async function (response) {
          try {
            // Step C: Verify payment signature on backend and save order
            const verifyPayload = {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              ...customerDetails,
            };

            const confirmedOrder = await ordersApi.verifyRazorpayPayment(verifyPayload);

            const realOrderId = confirmedOrder.order_number || (
              confirmedOrder.order_id
                ? `FE-${confirmedOrder.order_id.toString().padStart(6, '0')}`
                : `FE-${Math.floor(100000 + Math.random() * 900000)}`
            );

            const orderSummary = {
              orderId: realOrderId,
              orderNumericId: confirmedOrder.order_id,
              items: [...cartItems],
              total: total,
              customer: { ...formData },
              date: new Date().toLocaleString(),
              estimatedDelivery: '30-40 mins',
              paymentId: response.razorpay_payment_id,
            };

            setOrderPlaced(orderSummary);
            clearCart();
          } catch (verifyErr) {
            console.error('Payment verification failed:', verifyErr);
            setError(verifyErr.response?.data?.detail || verifyErr.message || 'Payment verification failed. Please contact support.');
          } finally {
            setIsSubmitting(false);
          }
        },
      };

      const razorpayInstance = new window.Razorpay(options);
      razorpayInstance.on('payment.failed', function (response) {
        setIsSubmitting(false);
        setError(`Payment Failed: ${response.error.description || 'Transaction declined'}`);
      });
      razorpayInstance.open();
    } catch (err) {
      console.error('Razorpay initialization failed:', err);
      setError(err.response?.data?.detail || err.message || 'Payment initialization failed. Please try again.');
      setIsSubmitting(false);
    }
  };

  // If cart is empty and no order was just placed, redirect/show message
  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <div className="bg-gray-50 min-h-[80vh] py-16 flex items-center justify-center">
        <div className="max-w-md w-full mx-auto px-4 text-center">
          <div className="w-20 h-20 bg-orange-100 text-primary rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
            🛒
          </div>
          <h2 className="text-2xl font-black text-gray-900 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-6 text-sm">
            Add some delicious items from our menu before proceeding to checkout.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primaryHover text-white font-bold px-6 py-3 rounded-full text-sm shadow-md hover:shadow-lg transition-all"
          >
            <ArrowLeft className="w-4 h-4" /> Return to Menu
          </Link>
        </div>
      </div>
    );
  }

  // Order Success Screen
  if (orderPlaced) {
    return (
      <div className="bg-gray-50 min-h-[85vh] py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="max-w-2xl w-full bg-white rounded-3xl p-8 sm:p-12 shadow-soft border border-gray-100 text-center animate-fade-in">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
            <CheckCircle className="w-10 h-10" />
          </div>

          <span className="inline-block bg-emerald-50 text-emerald-700 text-xs font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-3 border border-emerald-200">
            Order Confirmed
          </span>

          <h1 className="text-3xl sm:text-4xl font-black text-gray-900 mb-2">
            Thank you for your order!
          </h1>
          <p className="text-gray-500 text-sm sm:text-base max-w-md mx-auto mb-6">
            We've received your order and the kitchen has started preparing your food.
          </p>

          {/* Order Details Card */}
          <div className="bg-gray-50 rounded-2xl p-6 mb-8 text-left border border-gray-200/80">
            <div className="flex flex-wrap justify-between items-center pb-4 mb-4 border-b border-gray-200 gap-2">
              <div>
                <span className="text-xs text-gray-400 font-semibold block uppercase">Order ID</span>
                <span className="text-base font-extrabold text-primary">{orderPlaced.orderId}</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-full border border-gray-200 text-xs font-bold text-gray-700 shadow-sm">
                <Clock className="w-4 h-4 text-primary" />
                <span>Estimated Arrival: {orderPlaced.estimatedDelivery}</span>
              </div>
            </div>

            {/* Delivery address */}
            <div className="mb-4">
              <span className="text-xs text-gray-400 font-semibold block uppercase mb-1">Delivering to</span>
              <p className="text-sm font-bold text-gray-900">{orderPlaced.customer.fullName || 'Valued Customer'}</p>
              <p className="text-xs text-gray-600">
                {orderPlaced.customer.address}, {orderPlaced.customer.city}
              </p>
              {orderPlaced.customer.phone && (
                <p className="text-xs text-gray-500 mt-0.5">Phone: {orderPlaced.customer.phone}</p>
              )}
            </div>

            {/* Ordered Items summary */}
            <div className="pt-3 border-t border-gray-200">
              <span className="text-xs text-gray-400 font-semibold block uppercase mb-2">Items Summary</span>
              <ul className="space-y-1.5">
                {orderPlaced.items.map((item) => (
                  <li key={item.id} className="flex justify-between text-xs text-gray-700">
                    <span>
                      <span className="font-bold text-gray-900">{item.quantity}x</span> {item.name}
                    </span>
                    <span className="font-semibold text-gray-900">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="flex justify-between pt-3 mt-3 border-t border-gray-200 font-extrabold text-sm text-gray-900">
                <span>Total Paid</span>
                <span className="text-primary text-base">₹{orderPlaced.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {orderPlaced.orderNumericId && (
              <Link
                to={`/track/${orderPlaced.orderNumericId}`}
                className="inline-flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-bold px-8 py-3.5 rounded-full text-sm shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
              >
                <Truck className="w-4 h-4" />
                Track Live Delivery Map
              </Link>
            )}
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-bold px-8 py-3.5 rounded-full text-sm shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
            >
              <ShoppingBag className="w-4 h-4" />
              Order More Food
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation / Header */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:text-primary transition-colors font-medium">
            Home
          </Link>
          <ChevronRight className="w-4 h-4 text-gray-400" />
          <Link to="/cart" className="hover:text-primary transition-colors font-medium">
            Cart
          </Link>
          <ChevronRight className="w-4 h-4 text-gray-400" />
          <span className="text-gray-900 font-bold">Checkout</span>
        </div>

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-black text-gray-900">Checkout</h1>
            <p className="text-gray-500 text-sm mt-1">
              Please enter your delivery and payment details to complete your order.
            </p>
          </div>
          <Link
            to="/cart"
            className="hidden sm:inline-flex items-center gap-2 text-primary hover:text-primaryHover font-bold text-sm bg-orange-50 px-4 py-2 rounded-full transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Edit Cart
          </Link>
        </div>

        <form onSubmit={handlePlaceOrder}>
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left Column: Delivery & Payment Details */}
            <div className="flex-1 space-y-8">
              {/* Delivery Details Card */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                  <div className="p-2.5 bg-orange-100 text-primary rounded-2xl">
                    <Truck className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">Delivery Address</h2>
                    <p className="text-xs text-gray-500">Where should we deliver your delicious meal?</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                      Full Name *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                        <User className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="block w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                        <Phone className="w-4 h-4" />
                      </div>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+1 (555) 000-0000"
                        className="block w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                      Street Address *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        name="address"
                        required
                        value={formData.address}
                        onChange={handleInputChange}
                        placeholder="Apartment, suite, street address"
                        className="block w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                      City *
                    </label>
                    <input
                      type="text"
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="New York"
                      className="block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                      Delivery Instructions (Optional)
                    </label>
                    <input
                      type="text"
                      name="deliveryNotes"
                      value={formData.deliveryNotes}
                      onChange={handleInputChange}
                      placeholder="e.g. Ring bell, leave at door"
                      className="block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method Card */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                  <div className="p-2.5 bg-orange-100 text-primary rounded-2xl">
                    <CreditCard className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">Payment Method</h2>
                    <p className="text-xs text-gray-500">Choose how you would like to pay</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                  {/* Credit/Debit Card Option */}
                  <label
                    className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                      formData.paymentMethod === 'card'
                        ? 'border-primary bg-orange-50/50 shadow-sm'
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={formData.paymentMethod === 'card'}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <CreditCard className={`w-6 h-6 mb-2 ${formData.paymentMethod === 'card' ? 'text-primary' : 'text-gray-500'}`} />
                    <span className="text-xs font-bold text-gray-900">Credit / Debit Card</span>
                    <span className="text-[10px] text-gray-400 mt-0.5">Visa, Mastercard</span>
                  </label>

                  {/* Cash on Delivery Option */}
                  <label
                    className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                      formData.paymentMethod === 'cash'
                        ? 'border-primary bg-orange-50/50 shadow-sm'
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cash"
                      checked={formData.paymentMethod === 'cash'}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <Banknote className={`w-6 h-6 mb-2 ${formData.paymentMethod === 'cash' ? 'text-primary' : 'text-gray-500'}`} />
                    <span className="text-xs font-bold text-gray-900">Cash on Delivery</span>
                    <span className="text-[10px] text-gray-400 mt-0.5">Pay at your doorstep</span>
                  </label>

                  {/* UPI / Digital Wallet Option */}
                  <label
                    className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                      formData.paymentMethod === 'upi'
                        ? 'border-primary bg-orange-50/50 shadow-sm'
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="upi"
                      checked={formData.paymentMethod === 'upi'}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <div className="text-2xl mb-1">⚡</div>
                    <span className="text-xs font-bold text-gray-900">UPI / Wallet</span>
                    <span className="text-[10px] text-gray-400 mt-0.5">Instant Digital Pay</span>
                  </label>
                </div>

                {/* Online Payment (Razorpay) info badge for Card & UPI */}
                {(formData.paymentMethod === 'card' || formData.paymentMethod === 'upi') && (
                  <div className="p-4 bg-orange-50 border border-orange-200/60 rounded-2xl animate-fade-in text-xs text-gray-700 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-gray-900 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        Razorpay Live Gateway
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-primary bg-white px-2 py-0.5 rounded-full border border-orange-200">
                        Official Test Mode
                      </span>
                    </div>
                    <p className="text-gray-600 leading-relaxed text-[11px]">
                      Supports <strong>Google Pay (GPay)</strong>, <strong>PhonePe</strong>, <strong>Paytm UPI</strong>, <strong>Debit/Credit Cards</strong> & <strong>NetBanking</strong> via official Razorpay modal upon clicking Place Order.
                    </p>
                  </div>
                )}

                <div className="mt-4 flex items-center gap-2 text-xs text-gray-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>256-bit encrypted secure checkout</span>
                </div>
              </div>
            </div>

            {/* Right Column: Order Summary & Place Order */}
            <div className="w-full lg:w-96">
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 sm:p-8 sticky top-28">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h2>

                {/* Items List */}
                <div className="max-h-60 overflow-y-auto pr-1 divide-y divide-gray-100 mb-6">
                  {cartItems.map((item) => (
                    <div key={item.id} className="py-3 flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 rounded-xl object-cover bg-gray-100 flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-gray-900 truncate">{item.name}</h4>
                        <span className="text-[11px] text-gray-400">
                          {item.quantity} × ₹{typeof item.price === 'number' ? item.price.toFixed(2) : item.price}
                        </span>
                      </div>
                      <span className="text-xs font-bold text-gray-900">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="space-y-3 pt-4 border-t border-gray-100 text-sm">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span className="font-semibold">₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Delivery Fee</span>
                    <span className="font-semibold">₹{deliveryFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>GST & Taxes (5%)</span>
                    <span className="font-semibold">₹{taxes.toFixed(2)}</span>
                  </div>
                  <div className="pt-4 mt-2 border-t border-gray-100 flex justify-between items-center">
                    <span className="text-base font-extrabold text-gray-900">Total</span>
                    <span className="text-2xl font-black text-primary">₹{total.toFixed(2)}</span>
                  </div>
                </div>

                {error && (
                  <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-2xl text-xs text-red-600 font-medium text-center">
                    {error}
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting || cartItems.length === 0}
                  className="w-full mt-6 bg-primary hover:bg-primaryHover disabled:opacity-50 text-white font-bold py-4 rounded-full flex items-center justify-center gap-2 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Placing Order...</span>
                    </>
                  ) : (
                    <>
                      <span>Place Order</span>
                      <ChevronRight className="h-5 w-5" />
                    </>
                  )}
                </button>

                <p className="text-[11px] text-gray-400 text-center mt-4">
                  By placing order, you agree to FoodieExpress Terms & Privacy.
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
