/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import PosTerminal from './components/PosTerminal';
import Dashboard from './components/Dashboard';
import Integrations from './components/Integrations';
import AdminProducts from './components/AdminProducts';
import Auth from './components/Auth';
import { auth } from './lib/firebase';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { LayoutDashboard, MonitorSmartphone, Puzzle, Store, Settings, LogOut, Package } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'pos' | 'dashboard' | 'integrations' | 'products'>('pos');
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleSignOut = () => {
    signOut(auth);
  };

  if (authLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-500">Loading...</div>;
  }

  if (!user) {
    return <Auth onLogin={() => {}} />;
  }

  const navItems = [
    { id: 'pos', label: 'Terminal', icon: MonitorSmartphone },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'integrations', label: 'Integrations', icon: Puzzle },
  ];

  return (
    <div className="flex h-screen w-full bg-slate-50 overflow-hidden font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-900">
      {/* Sidebar Navigation */}
      <div className="w-24 lg:w-64 bg-slate-900 text-slate-300 flex flex-col justify-between py-6 px-4 z-10">
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-3 px-2 text-white">
            <div className="w-8 h-8 rounded-lg bg-indigo-500 text-white flex items-center justify-center flex-shrink-0">
              <Store className="w-5 h-5" />
            </div>
            <span className="text-xl font-semibold tracking-tight hidden lg:block">Nexus POS</span>
          </div>

          <nav className="flex flex-col gap-2">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as any)}
                  className={`relative flex items-center gap-3 px-4 py-3 rounded-xl transition-colors group ${
                    isActive ? 'bg-indigo-600/10 text-white border border-indigo-500/20' : 'hover:bg-slate-800'
                  }`}
                >
                  <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? '' : 'opacity-60'}`} />
                  <span className={`font-medium hidden lg:block ${isActive ? '' : ''}`}>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col gap-2">
          <button className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800 transition-colors">
            <Settings className="w-5 h-5 flex-shrink-0 opacity-60" />
            <span className="font-medium hidden lg:block">Settings</span>
          </button>
          <button onClick={handleSignOut} className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800 transition-colors group">
            <LogOut className="w-5 h-5 flex-shrink-0 opacity-60 group-hover:text-red-400 group-hover:opacity-100 transition-colors" />
            <span className="font-medium hidden lg:block group-hover:text-red-400 transition-colors">Sign out</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-200 px-6 lg:px-8 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center bg-slate-100 rounded-full px-4 py-2 w-full max-w-sm">
            <svg className="w-4 h-4 text-slate-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            <input type="text" placeholder="Search..." className="bg-transparent border-none text-sm focus:outline-none w-full" />
            <span className="text-[10px] bg-white text-slate-400 px-1.5 py-0.5 rounded border shadow-sm font-mono hidden sm:inline-block">CMD+K</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex flex-col text-right hidden sm:flex">
              <span className="text-sm font-semibold">Nexus Store</span>
              <span className="text-xs text-slate-400">{user.email}</span>
            </div>
            <div className="w-10 h-10 bg-slate-200 rounded-full border-2 border-white shadow-sm overflow-hidden flex-shrink-0">
              <div className="w-full h-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold uppercase">{user.email?.[0] || 'U'}</div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-hidden p-6 lg:p-8 relative">
          <div className="h-full w-full max-w-7xl mx-auto">
            {activeTab === 'pos' && (
            <motion.div
              key="pos"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              <PosTerminal />
            </motion.div>
          )}
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              <Dashboard />
            </motion.div>
          )}
          {activeTab === 'products' && (
            <motion.div
              key="products"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              <AdminProducts />
            </motion.div>
          )}
          {activeTab === 'integrations' && (
            <motion.div
              key="integrations"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              <Integrations />
            </motion.div>
          )}
          </div>
        </div>
      </main>
    </div>
  );
}
