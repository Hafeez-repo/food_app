import React from 'react';
import { Link } from 'react-router-dom';
import { Package, ChevronRight, Clock, CheckCircle } from 'lucide-react';
import { ordersApi } from '../services/api';

const statusColors = {
  Pending: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  Confirmed: 'bg-blue-50 text-blue-700 border-blue-200',
  Preparing: 'bg-orange-50 text-orange-700 border-orange-200',
  'Out for Delivery': 'bg-indigo-50 text-indigo-700 border-indigo-200',
  Delivered: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Cancelled: 'bg-red-50 text-red-700 border-red-200',
};

const OrderHistory = () => {
  const [orders, setOrders] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState('');

  React.useEffect(() => {
    ordersApi
      .getAll()
      .then(setOrders)
      .catch(() => setError('Failed to load your orders.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-red-500 font-semibold">{error}</p>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 py-16">
        <Package className="w-16 h-16 text-gray-300" />
        <h2 className="text-2xl font-black text-gray-800">No orders yet</h2>
        <p className="text-gray-500 text-sm">Your order history will appear here after your first purchase.</p>
        <Link
          to="/"
          className="mt-2 inline-flex items-center gap-2 bg-primary hover:bg-primaryHover text-white font-bold px-6 py-3 rounded-full text-sm shadow-md transition-all"
        >
          Browse Menu
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-black text-gray-900 mb-8">My Orders</h1>
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
              {/* Order header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-gray-100">
                <div>
                  <span className="text-xs text-gray-400 font-semibold uppercase block">Order</span>
                  <span className="text-base font-extrabold text-primary">{order.order_number}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Link
                    to={`/track/${order.id}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-50 hover:bg-orange-100 text-primary border border-orange-200 rounded-full text-xs font-bold transition-colors"
                  >
                    <span>📍 Track Order</span>
                  </Link>
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                      statusColors[order.status] || 'bg-gray-50 text-gray-600 border-gray-200'
                    }`}
                  >
                    <CheckCircle className="w-3 h-3" />
                    {order.status}
                  </span>
                </div>
              </div>

              {/* Items */}
              <ul className="space-y-2 mb-4">
                {order.items.map((oi) => (
                  <li key={oi.id} className="flex items-center gap-3">
                    {oi.image && (
                      <img
                        src={oi.image}
                        alt={oi.food_name}
                        className="w-10 h-10 rounded-xl object-cover bg-gray-100 flex-shrink-0"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <span className="text-sm font-bold text-gray-900 truncate block">{oi.food_name}</span>
                      <span className="text-xs text-gray-400">{oi.restaurant_name}</span>
                    </div>
                    <span className="text-xs font-semibold text-gray-700 flex-shrink-0">
                      {oi.quantity}× ₹{oi.unit_price.toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Footer */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-gray-100 text-xs text-gray-500">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{new Date(order.created_at).toLocaleString()}</span>
                </div>
                <span className="text-sm font-extrabold text-gray-900">
                  Total: <span className="text-primary">₹{order.total_amount.toFixed(2)}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OrderHistory;
