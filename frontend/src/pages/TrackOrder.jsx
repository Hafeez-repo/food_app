import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  CheckCircle2, 
  Clock, 
  Navigation, 
  Phone, 
  ShieldCheck, 
  Store, 
  MapPin, 
  Bike, 
  ShoppingBag, 
  AlertCircle,
  ChevronRight,
  ArrowLeft
} from 'lucide-react';
import { ordersApi } from '../services/api';

// Defined Order Statuses
const STATUS_STEPS = [
  'Order Placed',
  'Order Confirmed',
  'Food Preparing',
  'Ready for Pickup',
  'Picked Up',
  'Out for Delivery',
  'Delivered'
];

// Sample Route Waypoints (Realistic urban coordinates - central dining to residential hub)
const ROUTE_COORDINATES = [
  [13.0827, 80.2707], // Demo Restaurant (Kitchen Hub)
  [13.0838, 80.2685],
  [13.0850, 80.2650],
  [13.0842, 80.2605],
  [13.0820, 80.2560],
  [13.0795, 80.2515],
  [13.0768, 80.2470],
  [13.0740, 80.2435],
  [13.0715, 80.2410], // Customer Delivery Location
];

// Generate consistent demo delivery person based on order ID
const getDemoDeliveryPerson = (orderId) => {
  const drivers = [
    { name: 'Karthik Subramanian', phone: '+91 98401 23456', vehicle: 'TN 07 BZ 4589 (Hero Electric)', rating: '4.9 ★', avatar: '🛵' },
    { name: 'Mohammed Imran', phone: '+91 98842 87654', vehicle: 'TN 09 CQ 1234 (Ather 450X)', rating: '4.8 ★', avatar: '⚡' },
    { name: 'Suresh Kumar', phone: '+91 97910 56789', vehicle: 'TN 02 AX 7890 (TVS iQube)', rating: '4.9 ★', avatar: '🛵' },
  ];
  const num = parseInt(String(orderId).replace(/\D/g, ''), 10) || 1;
  const driver = drivers[num % drivers.length];
  return {
    ...driver,
    id: `DP-${1000 + (num % 899)}`,
  };
};

const TrackOrder = () => {
  const { orderId } = useParams();

  // Order & details state
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Simulation state
  const [progress, setProgress] = useState(0.2); // 0.0 to 1.0 (starts at ~20% ready/picked up)
  const [isRunning, setIsRunning] = useState(true);
  const [currentStatusIndex, setCurrentStatusIndex] = useState(4); // default: Picked Up
  const [deliveryPerson, setDeliveryPerson] = useState(null);

  // Map references
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const bikeMarkerRef = useRef(null);

  // Load Order Data
  useEffect(() => {
    let isMounted = true;
    const fetchOrder = async () => {
      try {
        if (!orderId) throw new Error('Invalid order ID');
        const numId = parseInt(orderId, 10);
        const data = await ordersApi.getById(numId);
        if (isMounted) {
          setOrder(data);
          setDeliveryPerson(getDemoDeliveryPerson(data.id || orderId));
        }
      } catch (err) {
        if (isMounted) {
          // If fresh demo or direct view without DB order, load graceful demo state
          const fallbackOrder = {
            id: orderId || 'DEMO-101',
            order_number: `FE-${String(orderId).padStart(6, '0')}`,
            customer_name: 'Valued Customer',
            customer_address: '14, Greenways Road, R.A. Puram, Chennai',
            total_amount: 548.0,
            items: [
              { id: 1, food_name: 'Hyderabadi Dum Chicken Biryani', quantity: 1, unit_price: 379.0, restaurant_name: 'Punjab Grill & Dhaba' },
              { id: 2, food_name: 'Wild Berry Bliss Milkshake', quantity: 1, unit_price: 189.0, restaurant_name: 'Foodie Express' }
            ]
          };
          setOrder(fallbackOrder);
          setDeliveryPerson(getDemoDeliveryPerson(orderId));
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchOrder();
    return () => { isMounted = false; };
  }, [orderId]);

  // Calculate current interpolated coordinate along route
  const getPositionAtProgress = (pct) => {
    const clamped = Math.max(0, Math.min(1, pct));
    const totalSegments = ROUTE_COORDINATES.length - 1;
    const scaled = clamped * totalSegments;
    const segmentIndex = Math.min(Math.floor(scaled), totalSegments - 1);
    const subPct = scaled - segmentIndex;

    const [startLat, startLng] = ROUTE_COORDINATES[segmentIndex];
    const [endLat, endLng] = ROUTE_COORDINATES[segmentIndex + 1];

    const lat = startLat + (endLat - startLat) * subPct;
    const lng = startLng + (endLng - startLng) * subPct;
    return [lat, lng];
  };

  // Synchronize Order Status with Progress
  useEffect(() => {
    if (progress <= 0.05) {
      setCurrentStatusIndex(0); // Order Placed
    } else if (progress <= 0.15) {
      setCurrentStatusIndex(1); // Order Confirmed
    } else if (progress <= 0.25) {
      setCurrentStatusIndex(2); // Food Preparing
    } else if (progress <= 0.35) {
      setCurrentStatusIndex(3); // Ready for Pickup
    } else if (progress <= 0.50) {
      setCurrentStatusIndex(4); // Picked Up
    } else if (progress < 1.0) {
      setCurrentStatusIndex(5); // Out for Delivery
    } else {
      setCurrentStatusIndex(6); // Delivered
    }
  }, [progress]);

  // Simulation Loop Timer
  useEffect(() => {
    if (!isRunning || progress >= 1.0) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 0.015; // Smooth incremental step
        if (next >= 1.0) {
          setIsRunning(false);
          return 1.0;
        }
        return next;
      });
    }, 1200);

    return () => clearInterval(interval);
  }, [isRunning, progress]);

  // Initialize Leaflet Map once loading finishes and DOM element is available
  useEffect(() => {
    if (loading || !mapContainerRef.current) return;

    // Clean up previous instance if any
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    const startPos = ROUTE_COORDINATES[0];
    const endPos = ROUTE_COORDINATES[ROUTE_COORDINATES.length - 1];

    // Create Map Instance
    const map = L.map(mapContainerRef.current, {
      zoomControl: true,
      scrollWheelZoom: false,
    }).setView(startPos, 14);

    // Reliable OpenStreetMap tile provider with CartoDB Voyager fallback
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      maxZoom: 19,
      subdomains: 'abcd',
    }).addTo(map);

    // Custom Icon Creators
    const createHtmlIcon = (emoji, label, color) => L.divIcon({
      className: 'custom-leaflet-marker',
      html: `
        <div style="display: flex; flex-direction: column; align-items: center; transform: translate(-50%, -100%); pointer-events: none;">
          <div style="background: white; border: 2px solid ${color}; padding: 3px 8px; border-radius: 999px; font-weight: 800; font-size: 11px; color: #111; box-shadow: 0 4px 10px rgba(0,0,0,0.15); white-space: nowrap; margin-bottom: 2px;">
            ${label}
          </div>
          <div style="width: 36px; height: 36px; background: ${color}; border: 3px solid white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 17px; box-shadow: 0 4px 12px rgba(0,0,0,0.25);">
            ${emoji}
          </div>
          <div style="width: 0; height: 0; border-left: 5px solid transparent; border-right: 5px solid transparent; border-top: 6px solid ${color};"></div>
        </div>
      `,
      iconSize: [0, 0],
    });

    // Marker 1: Demo Restaurant
    L.marker(startPos, {
      icon: createHtmlIcon('🍳', 'Demo Restaurant', '#ea580c'),
    }).addTo(map).bindPopup('<b>Demo Restaurant (Kitchen)</b><br>Order preparation hub');

    // Marker 2: Customer Delivery Location
    L.marker(endPos, {
      icon: createHtmlIcon('🏠', 'Delivery Destination', '#16a34a'),
    }).addTo(map).bindPopup('<b>Your Delivery Address</b><br>Customer Location');

    // Draw Route Polyline
    L.polyline(ROUTE_COORDINATES, {
      color: '#ea580c',
      weight: 5,
      opacity: 0.85,
      dashArray: '8, 8',
    }).addTo(map);

    // Marker 3: Moving Virtual Delivery Person
    const initialPos = getPositionAtProgress(progress);
    const bikeIcon = L.divIcon({
      className: 'bike-leaflet-marker',
      html: `
        <div style="width: 44px; height: 44px; background: #2563eb; border: 3px solid white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 22px; box-shadow: 0 6px 16px rgba(37,99,235,0.45); transform: translate(-50%, -50%);">
          🛵
        </div>
      `,
      iconSize: [0, 0],
    });

    const bikeMarker = L.marker(initialPos, { icon: bikeIcon }).addTo(map)
      .bindPopup('<b>Virtual Delivery Partner</b><br>Live on route');

    bikeMarkerRef.current = bikeMarker;
    mapInstanceRef.current = map;

    // Fit bounds and force Leaflet to recalculate container dimensions
    map.fitBounds(L.polyline(ROUTE_COORDINATES).getBounds(), { padding: [50, 50] });
    
    // Invalidate size immediately and after render tick
    map.invalidateSize();
    const timer = setTimeout(() => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.invalidateSize();
      }
    }, 250);

    return () => {
      clearTimeout(timer);
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [loading]);

  // Update bike marker position on map smoothly as progress updates
  useEffect(() => {
    if (!bikeMarkerRef.current || !mapInstanceRef.current) return;
    const newPos = getPositionAtProgress(progress);
    bikeMarkerRef.current.setLatLng(newPos);
  }, [progress]);

  // Derived metrics
  const remainingDistanceKm = Math.max(0, ((1 - progress) * 3.8)).toFixed(1);
  const remainingMinutes = Math.max(0, Math.ceil((1 - progress) * 18));
  const currentStatus = STATUS_STEPS[currentStatusIndex];

  // Control Handlers (Must actually work)
  const handleStart = () => {
    if (progress >= 1.0) setProgress(0);
    setIsRunning(true);
  };

  const handlePause = () => setIsRunning(false);
  const handleResume = () => setIsRunning(true);

  const handleComplete = () => {
    setProgress(1.0);
    setIsRunning(false);
    setCurrentStatusIndex(6); // Delivered
  };

  const handleRestart = () => {
    setProgress(0.05);
    setIsRunning(true);
    setCurrentStatusIndex(0);
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView(ROUTE_COORDINATES[0], 14);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[70vh]">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation & Header */}
        <div className="flex items-center justify-between mb-6">
          <Link
            to="/orders"
            className="inline-flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to My Orders
          </Link>
          <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-800 text-xs font-extrabold px-3 py-1.5 rounded-full">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
            SIMULATED LIVE TRACKING (DEMO)
          </div>
        </div>

        {/* Page Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
              Track Delivery
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Order ID: <span className="font-extrabold text-primary">{order?.order_number || `FE-${orderId}`}</span>
            </p>
          </div>

          {/* Quick ETA Badge */}
          <div className="bg-white rounded-2xl px-5 py-3 shadow-soft border border-gray-100 flex items-center gap-4">
            <div className="p-2.5 bg-orange-50 text-primary rounded-xl">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-bold text-gray-400 uppercase">Estimated Arrival</div>
              <div className="text-xl font-black text-gray-900">
                {progress >= 1.0 ? (
                  <span className="text-emerald-600 flex items-center gap-1.5">
                    <CheckCircle2 className="w-5 h-5" /> Arrived!
                  </span>
                ) : (
                  <span>{remainingMinutes} mins ({remainingDistanceKm} km away)</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Main Grid: Map & Controls on Left, Details & Timeline on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Interactive Map + Delivery Control Panel */}
          <div className="lg:col-span-8 space-y-6">
            {/* Interactive Leaflet Map Card */}
            <div className="bg-white rounded-3xl shadow-soft border border-gray-100 overflow-hidden">
              <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between bg-white/80">
                <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                  <Navigation className="w-4 h-4 text-primary" />
                  <span>Live Route Map (OpenStreetMap & Leaflet)</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Live GPS Active
                </div>
              </div>

              {/* Map Viewport Container */}
              <div 
                ref={mapContainerRef} 
                style={{ height: '460px', width: '100%', minHeight: '460px', position: 'relative' }}
                className="bg-slate-100 z-0"
              />

              {/* Map Footer Route Info Bar */}
              <div className="p-4 bg-gray-50 border-t border-gray-100 flex flex-wrap items-center justify-between text-xs text-gray-600 gap-2">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-full bg-orange-600 inline-block" /> Demo Restaurant
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-full bg-blue-600 inline-block" /> Partner: {deliveryPerson?.name}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-full bg-emerald-600 inline-block" /> Destination
                  </span>
                </div>
                <span className="text-gray-400 font-medium">Demo GPS simulation coordinates</span>
              </div>
            </div>

            {/* Functional Delivery Control Panel */}
            <div className="bg-white rounded-3xl p-6 shadow-soft border border-gray-100">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
                <div>
                  <h3 className="text-base font-extrabold text-gray-900">Delivery Control Panel</h3>
                  <p className="text-xs text-gray-500">Interactive live simulation controls for testers & customer review</p>
                </div>
                <span className="text-xs font-extrabold text-primary bg-orange-50 px-3 py-1 rounded-full">
                  Progress: {Math.round(progress * 100)}%
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden mb-6">
                <div 
                  className="h-full bg-gradient-to-r from-orange-500 to-emerald-500 transition-all duration-300"
                  style={{ width: `${Math.round(progress * 100)}%` }}
                />
              </div>

              {/* Functional Action Buttons */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                <button
                  onClick={handleStart}
                  disabled={isRunning && progress < 1.0}
                  className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 disabled:opacity-40 text-white font-bold text-xs shadow-sm transition-all"
                >
                  <Play className="w-3.5 h-3.5" /> Start
                </button>

                <button
                  onClick={handlePause}
                  disabled={!isRunning || progress >= 1.0}
                  className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-gray-800 hover:bg-gray-900 disabled:opacity-40 text-white font-bold text-xs shadow-sm transition-all"
                >
                  <Pause className="w-3.5 h-3.5" /> Pause
                </button>

                <button
                  onClick={handleResume}
                  disabled={isRunning || progress >= 1.0}
                  className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white font-bold text-xs shadow-sm transition-all"
                >
                  <Play className="w-3.5 h-3.5" /> Resume
                </button>

                <button
                  onClick={handleComplete}
                  disabled={progress >= 1.0}
                  className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white font-bold text-xs shadow-sm transition-all"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" /> Complete
                </button>

                <button
                  onClick={handleRestart}
                  className="col-span-2 sm:col-span-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Restart
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Driver Details, Order Timeline, Items Card */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Virtual Delivery Person Card */}
            {deliveryPerson && (
              <div className="bg-white rounded-3xl p-6 shadow-soft border border-gray-100">
                <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-primary bg-orange-50 px-2.5 py-1 rounded-full mb-3">
                  Assigned Delivery Partner
                </span>

                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center text-2xl shadow-md">
                    {deliveryPerson.avatar}
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-gray-900">{deliveryPerson.name}</h3>
                    <p className="text-xs text-gray-400 font-medium">Partner ID: {deliveryPerson.id}</p>
                    <div className="flex items-center gap-2 text-xs font-bold text-amber-500 mt-0.5">
                      <span>{deliveryPerson.rating}</span>
                      <span className="text-gray-300">•</span>
                      <span className="text-gray-500 font-medium">Verified Driver</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-2xl p-3.5 text-xs text-gray-700 space-y-1.5 mb-4 border border-gray-100">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Vehicle:</span>
                    <span className="font-bold text-gray-900">{deliveryPerson.vehicle}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Status:</span>
                    <span className="font-bold text-blue-600">{currentStatus}</span>
                  </div>
                </div>

                <a
                  href={`tel:${deliveryPerson.phone}`}
                  className="w-full inline-flex items-center justify-center gap-2 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-bold py-2.5 rounded-xl text-xs transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" /> Call Delivery Partner ({deliveryPerson.phone})
                </a>
              </div>
            )}

            {/* Delivery Progress Timeline (7 Stages) */}
            <div className="bg-white rounded-3xl p-6 shadow-soft border border-gray-100">
              <h3 className="text-base font-extrabold text-gray-900 mb-4">Delivery Status Timeline</h3>
              
              <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100">
                {STATUS_STEPS.map((statusName, idx) => {
                  const isDone = idx < currentStatusIndex;
                  const isCurrent = idx === currentStatusIndex;

                  return (
                    <div key={statusName} className="relative flex items-start gap-3">
                      {/* Timeline dot */}
                      <div
                        className={`absolute -left-6 top-1 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold border-2 transition-all ${
                          isDone
                            ? 'bg-emerald-500 border-emerald-500 text-white'
                            : isCurrent
                            ? 'bg-primary border-white text-white shadow-md ring-4 ring-orange-100 animate-pulse'
                            : 'bg-white border-gray-300 text-gray-300'
                        }`}
                      >
                        {isDone ? '✓' : idx + 1}
                      </div>

                      <div className="min-w-0">
                        <p className={`text-xs font-bold ${isCurrent ? 'text-primary' : isDone ? 'text-gray-900' : 'text-gray-400'}`}>
                          {statusName}
                        </p>
                        {isCurrent && (
                          <span className="text-[10px] text-gray-500 block">
                            In progress right now...
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Order Summary & Restaurant Details */}
            <div className="bg-white rounded-3xl p-6 shadow-soft border border-gray-100">
              <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gray-100">
                <div className="p-2 bg-orange-50 text-primary rounded-xl">
                  <Store className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900">Demo Restaurant</h4>
                  <p className="text-xs text-gray-400">Central Kitchen Hub</p>
                </div>
              </div>

              {/* Order Items */}
              <div className="space-y-2 mb-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">
                  Items in this order
                </span>
                {order?.items && order.items.length > 0 ? (
                  order.items.map((it, idx) => (
                    <div key={it.id || idx} className="flex justify-between text-xs text-gray-700">
                      <span>
                        <span className="font-bold text-gray-900">{it.quantity}x</span> {it.food_name || it.name}
                      </span>
                      <span className="font-semibold text-gray-900">
                        ₹{((it.unit_price || it.price || 0) * it.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-gray-500">Order items details loaded.</p>
                )}
              </div>

              <div className="pt-3 border-t border-gray-100 flex justify-between text-sm font-extrabold text-gray-900">
                <span>Total Amount Paid</span>
                <span className="text-primary">₹{(order?.total_amount || 0).toFixed(2)}</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackOrder;
