import React, { useState, useMemo, useEffect } from 'react';
import { Product, CartItem } from '../types';
import { db } from '../lib/firebase';
import { collection, onSnapshot, addDoc, serverTimestamp } from 'firebase/firestore';
import { Search, Plus, Minus, Trash2, CreditCard, Banknote, Coffee } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function PosTerminal() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('All');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'products'), (snapshot) => {
      const prods: Product[] = [];
      snapshot.forEach((doc) => {
        prods.push({ id: doc.id, ...doc.data() } as Product);
      });
      setProducts(prods);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === 'All' || p.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [search, category, products]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const clearCart = () => setCart([]);

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    try {
      await addDoc(collection(db, 'orders'), {
        items: cart,
        subtotal,
        tax,
        total,
        createdAt: serverTimestamp()
      });
      alert(`Order completed! Total: $${total.toFixed(2)}`);
      clearCart();
    } catch(err) {
      console.error(err);
      alert('Error processing order');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
      {/* Product Catalog Section */}
      <div className="lg:col-span-8 flex flex-col gap-6 overflow-hidden h-full">
        <div className="flex items-center gap-4 shrink-0">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white text-slate-900 placeholder:text-slate-400 shadow-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2 shrink-0">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-4 py-1.5 rounded-full text-sm transition-colors whitespace-nowrap shrink-0 ${
                category === c
                  ? 'bg-indigo-600 text-white font-medium'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto pb-6">
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredProducts.map(product => (
              <motion.button
                key={product.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => addToCart(product)}
                className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow text-left flex flex-col"
              >
                <div className="w-full aspect-square bg-slate-100 rounded-xl mb-3 flex items-center justify-center text-slate-400">
                  <Coffee className="w-8 h-8" />
                </div>
                <p className="text-sm font-bold text-slate-800 truncate w-full">{product.name}</p>
                <p className="text-xs text-slate-400 mb-2 truncate w-full">{product.category}</p>
                <p className="text-sm font-semibold text-indigo-600 mt-auto">${product.price.toFixed(2)}</p>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Cart / Checkout Section */}
      <div className="lg:col-span-4 bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col h-full overflow-hidden">
        <div className="p-6 border-b border-slate-100 shrink-0">
          <div className="flex justify-between items-center mb-1">
            <h2 className="text-lg font-bold text-slate-800">Current Order</h2>
            {cart.length > 0 && (
              <button onClick={clearCart} className="text-xs text-indigo-600 font-semibold uppercase tracking-wider hover:text-indigo-800 transition-colors">
                Clear All
              </button>
            )}
          </div>
          <p className="text-xs text-slate-400">Active Order</p>
        </div>

        <div className="flex-1 overflow-y-auto flex flex-col bg-white">
          <div className="p-6 space-y-4">
            <AnimatePresence>
              {cart.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="py-12 flex flex-col items-center justify-center text-slate-400 space-y-3"
                >
                  <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center border border-slate-100">
                    <Coffee className="w-8 h-8 opacity-40" />
                  </div>
                  <p className="text-sm font-medium">Order is empty</p>
                </motion.div>
              ) : (
                cart.map((item, index) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center font-bold text-indigo-600 shrink-0">
                      {item.quantity}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-800 truncate">{item.name}</p>
                      <div className="flex gap-2 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => updateQuantity(item.id, -1)} className="text-[11px] bg-slate-100 hover:bg-slate-200 text-slate-600 px-2 py-0.5 rounded font-medium">
                          -1
                        </button>
                        <button onClick={() => updateQuantity(item.id, 1)} className="text-[11px] bg-slate-100 hover:bg-slate-200 text-slate-600 px-2 py-0.5 rounded font-medium">
                          +1
                        </button>
                      </div>
                    </div>
                    <p className="text-sm font-bold text-slate-800">${(item.price * item.quantity).toFixed(2)}</p>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-auto p-6 bg-slate-50/80 rounded-b-3xl border-t border-slate-100 shrink-0">
          <div className="space-y-2 mb-6">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Subtotal</span>
              <span className="font-medium text-slate-800">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Tax (8%)</span>
              <span className="font-medium text-slate-800">${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xl font-bold pt-2 border-t border-slate-200 mt-2 text-slate-900">
              <span>Total</span>
              <span className="text-indigo-600">${total.toFixed(2)}</span>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={handleCheckout}
              disabled={cart.length === 0}
              className="py-4 bg-white border border-slate-200 rounded-2xl font-bold text-slate-700 hover:bg-slate-100 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Draft
            </button>
            <button
              onClick={handleCheckout}
              disabled={cart.length === 0}
              className="py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              Checkout
            </button>
          </div>
          <div className="mt-4 flex items-center justify-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Card Reader Connected</span>
          </div>
        </div>
      </div>
    </div>
  );
}
