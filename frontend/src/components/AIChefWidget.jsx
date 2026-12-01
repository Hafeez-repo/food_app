import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  X,
  Send,
  Sparkles,
  ExternalLink,
  Plus,
  Check,
  Star,
  Wallet,
  RotateCcw,
} from 'lucide-react';
import chefAvatarImg from '../assets/ai-chef.jpg';
import { aiChefApi } from '../services/api';
import { useCart } from '../context/CartContext';

const QUICK_PROMPTS = [
  '🌙 Midnight cravings ideas',
  '💰 Budget snacks under ₹99',
  '🔥 Best meals under ₹149',
  '🥙 Arabian Shawarma & Mandi',
  '🍟 Crispy snacks & fries',
  '🌶️ Spicy comfort under ₹199',
  '♻️ Closing offers under ₹150',
  '🍰 Sweet dessert craving',
  '🥬 Light healthy veg meal',
];

const BUDGET_OPTIONS = [
  { label: 'Any Budget', value: null },
  { label: 'Under ₹99', value: 99 },
  { label: 'Under ₹149', value: 149 },
  { label: 'Under ₹199', value: 199 },
  { label: 'Under ₹299', value: 299 },
];

const INITIAL_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  text: "Hi! I'm Chef Aria 👨‍🍳 Tell me your mood, favorite flavors, or budget — I'll pick the best dishes & closing-hour deals for you. Click any food card I send to jump right to it!",
  recommendations: [],
};

const AIChefWidget = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [selectedBudget, setSelectedBudget] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [addedIds, setAddedIds] = useState({});

  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isOpen && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isLoading]);

  const sendMessage = async (textOverride = null) => {
    const query = (textOverride !== null ? textOverride : input).trim();
    if (!query || isLoading) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: query,
      recommendations: [],
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    if (textOverride === null) setInput('');
    setIsLoading(true);

    try {
      const historyPayload = nextMessages
        .filter((m) => m.id !== 'welcome')
        .slice(-6)
        .map((m) => ({ role: m.role, text: m.text }));

      const data = await aiChefApi.ask({
        message: query,
        history: historyPayload,
        budget: selectedBudget,
      });

      const assistantMsg = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        text: data.reply || 'Here are my top picks from our menu for you!',
        recommendations: Array.isArray(data.recommendations) ? data.recommendations : [],
        detectedBudget: data.detected_budget,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error('[AI Chef Error]', err);
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          text: 'Oops, kitchen signal hiccuped for a second! Please try asking again.',
          recommendations: [],
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    sendMessage();
  };

  const handleCardRedirect = (item) => {
    const target = item.redirectUrl || `/category/${item.categorySlug || 'all'}?q=${encodeURIComponent(item.name)}`;
    navigate(target);
    if (window.innerWidth < 640) {
      setIsOpen(false);
    }
  };

  const handleQuickAdd = (e, item) => {
    e.stopPropagation();
    addToCart({
      id: item.id,
      food_id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      restaurant: item.restaurant || item.category || 'Foodie Partner',
      category: item.category,
    });
    setAddedIds((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [item.id]: false }));
    }, 1600);
  };

  const handleResetChat = () => {
    setMessages([INITIAL_MESSAGE]);
    setSelectedBudget(null);
    setInput('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-3 w-[92vw] sm:w-[400px] h-[560px] max-h-[78vh] bg-white rounded-3xl shadow-2xl border border-orange-100 flex flex-col overflow-hidden animate-fade-in">
          {/* Header with Chef Profile */}
          <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 px-4 py-3.5 text-white flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative flex-shrink-0">
                <img
                  src={chefAvatarImg}
                  alt="Chef Aria AI"
                  className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-md bg-orange-100"
                />
                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-black tracking-tight truncate">Chef Aria • AI Food Guide</h3>
                  <Sparkles className="w-3.5 h-3.5 text-amber-200 flex-shrink-0" />
                </div>
                <p className="text-[11px] text-orange-100 font-medium truncate">
                  Mood, Taste & Budget Recommender
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleResetChat}
                className="p-1.5 rounded-full hover:bg-white/20 text-white/90 hover:text-white transition-colors"
                title="Reset chat"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/20 text-white/90 hover:text-white transition-colors"
                title="Close AI Chef"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Budget Selector Bar */}
          <div className="px-3 py-2 bg-orange-50/70 border-b border-orange-100 flex items-center gap-1.5 overflow-x-auto scrollbar-hide flex-shrink-0">
            <Wallet className="w-3.5 h-3.5 text-primary flex-shrink-0 mr-0.5" />
            {BUDGET_OPTIONS.map((opt) => {
              const active = selectedBudget === opt.value;
              return (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => setSelectedBudget(opt.value)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap transition-all ${
                    active
                      ? 'bg-primary text-white shadow-sm'
                      : 'bg-white text-gray-600 border border-orange-200/70 hover:border-primary/40'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-3.5 bg-gray-50/70">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div className={`flex items-end gap-2 max-w-[90%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
                    {!isUser && (
                      <img
                        src={chefAvatarImg}
                        alt="Chef Aria"
                        className="w-7 h-7 rounded-full object-cover border border-orange-200 flex-shrink-0 mb-0.5 bg-orange-50"
                      />
                    )}
                    <div
                      className={`px-3.5 py-2.5 rounded-2xl text-xs sm:text-[13px] leading-relaxed shadow-sm ${
                        isUser
                          ? 'bg-primary text-white rounded-br-sm font-medium'
                          : 'bg-white text-gray-800 border border-gray-100 rounded-bl-sm'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>

                  {/* Attached Clickable Food Recommendation Cards */}
                  {!isUser && msg.recommendations && msg.recommendations.length > 0 && (
                    <div className="mt-2.5 pl-9 w-full space-y-2">
                      {msg.recommendations.map((item) => {
                        const isAdded = addedIds[item.id];
                        return (
                          <div
                            key={item.id}
                            onClick={() => handleCardRedirect(item)}
                            className="bg-white hover:bg-orange-50/40 border border-gray-200 hover:border-primary/50 rounded-2xl p-2.5 flex items-center gap-2.5 cursor-pointer transition-all shadow-sm hover:shadow group"
                            title={`Open ${item.name}`}
                          >
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-14 h-14 rounded-xl object-cover flex-shrink-0 bg-gray-100"
                            />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span
                                  className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${
                                    item.isVeg ? 'bg-emerald-500' : 'bg-red-500'
                                  }`}
                                />
                                <h4 className="text-xs font-extrabold text-gray-900 truncate group-hover:text-primary transition-colors">
                                  {item.name}
                                </h4>
                              </div>

                              <div className="flex items-center gap-1.5 text-[10px] text-gray-500 mt-0.5 truncate">
                                <span className="truncate font-semibold">{item.restaurant}</span>
                                <span>•</span>
                                <span className="inline-flex items-center font-bold text-gray-700">
                                  <Star className="w-2.5 h-2.5 text-orange-500 fill-current mr-0.5" />
                                  {item.rating}
                                </span>
                              </div>

                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-xs font-black text-primary">
                                  ₹{item.price}
                                </span>
                                {item.originalPrice && (
                                  <span className="text-[10px] text-gray-400 line-through">
                                    ₹{item.originalPrice}
                                  </span>
                                )}
                                {item.isOffer && item.discountPercent && (
                                  <span className="text-[9px] font-black bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-full">
                                    {item.discountPercent}% OFF
                                  </span>
                                )}
                                <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-gray-400 group-hover:text-primary ml-auto">
                                  View <ExternalLink className="w-2.5 h-2.5" />
                                </span>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={(e) => handleQuickAdd(e, item)}
                              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold flex items-center gap-1 flex-shrink-0 transition-all ${
                                isAdded
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-orange-50 text-primary hover:bg-primary hover:text-white'
                              }`}
                              title="Add to cart"
                            >
                              {isAdded ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            {isLoading && (
              <div className="flex items-end gap-2">
                <img
                  src={chefAvatarImg}
                  alt="Chef Aria thinking"
                  className="w-7 h-7 rounded-full object-cover border border-orange-200 flex-shrink-0 bg-orange-50"
                />
                <div className="bg-white border border-gray-100 rounded-2xl rounded-bl-sm px-3.5 py-2.5 shadow-sm flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce [animation-delay:0.15s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce [animation-delay:0.3s]" />
                  <span className="text-[11px] text-gray-400 font-semibold ml-1">Chef Aria is picking dishes...</span>
                </div>
              </div>
            )}

            {/* Expanded multi-row quick mood/craving suggestions on initial view */}
            {messages.length === 1 && !isLoading && (
              <div className="pl-9 pt-1">
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 mb-2">
                  Try asking Chef Aria:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={`welcome-${prompt}`}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="px-2.5 py-1.5 bg-white hover:bg-orange-50 text-gray-700 hover:text-primary text-[11px] font-bold rounded-xl border border-orange-100 hover:border-primary/40 shadow-sm transition-all text-left"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Mood / Budget Prompts */}
          <div className="px-3 py-2 bg-white border-t border-gray-100 flex items-center gap-1.5 overflow-x-auto scrollbar-hide flex-shrink-0">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendMessage(prompt)}
                disabled={isLoading}
                className="px-2.5 py-1 bg-gray-100 hover:bg-orange-50 hover:text-primary text-gray-700 text-[11px] font-semibold rounded-full whitespace-nowrap transition-colors border border-transparent hover:border-orange-200 disabled:opacity-50"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleFormSubmit}
            className="p-3 bg-white border-t border-gray-100 flex items-center gap-2 flex-shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tell mood, taste, or budget (e.g. spicy under ₹250)..."
              className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="p-2.5 rounded-full bg-primary hover:bg-primaryHover disabled:opacity-40 text-white shadow-md transition-all flex-shrink-0"
              title="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Chef Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="group flex items-center gap-2.5 bg-white hover:bg-orange-50 border-2 border-primary/80 rounded-full p-1.5 pr-4 shadow-2xl hover:shadow-orange-200/70 transition-all duration-300 transform hover:-translate-y-0.5"
        title="Ask Chef Aria AI for food recommendations"
      >
        <div className="relative">
          <img
            src={chefAvatarImg}
            alt="AI Chef Profile"
            className="w-12 h-12 rounded-full object-cover border-2 border-orange-200 bg-orange-100 group-hover:scale-105 transition-transform"
          />
          <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white animate-pulse" />
        </div>
        <div className="text-left">
          <div className="flex items-center gap-1 text-xs font-black text-gray-900">
            <span>Ask AI Chef</span>
            <Sparkles className="w-3.5 h-3.5 text-primary" />
          </div>
          <div className="text-[10px] font-bold text-gray-500">
            Mood • Taste • Budget
          </div>
        </div>
      </button>
    </div>
  );
};

export default AIChefWidget;
