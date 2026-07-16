import React, { useState } from 'react';
import { mockIntegrations } from '../data';
import { CreditCard, Square, BookOpen, FileText, Mail, ShoppingBag, Plus, Check } from 'lucide-react';
import { motion } from 'motion/react';

const iconMap: Record<string, React.ElementType> = {
  CreditCard, Square, BookOpen, FileText, Mail, ShoppingBag
};

export default function Integrations() {
  const [integrations, setIntegrations] = useState(mockIntegrations);

  const toggleConnection = (id: string) => {
    setIntegrations(prev => prev.map(int => 
      int.id === id ? { ...int, connected: !int.connected } : int
    ));
  };

  const categories = ['All', 'payment', 'accounting', 'marketing', 'inventory'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredIntegrations = integrations.filter(int => 
    activeCategory === 'All' ? true : int.category === activeCategory
  );

  return (
    <div className="h-full flex flex-col gap-6 overflow-y-auto pb-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Integrations</h1>
        <p className="text-slate-500">Connect your favorite tools and services to streamline your workflow.</p>
      </div>

      <div className="flex gap-2 border-b border-slate-200 pb-2">
        {categories.map(c => (
          <button
            key={c}
            onClick={() => setActiveCategory(c)}
            className={`px-4 py-2 text-sm font-medium capitalize rounded-t-lg transition-colors relative ${
              activeCategory === c
                ? 'text-indigo-600'
                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
            }`}
          >
            {c}
            {activeCategory === c && (
              <motion.div
                layoutId="activeCategory"
                className="absolute bottom-[-2px] left-0 right-0 h-0.5 bg-indigo-600"
              />
            )}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredIntegrations.map(integration => {
          const Icon = iconMap[integration.icon] || Plus;
          return (
            <div key={integration.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col gap-4 transition-shadow hover:shadow-md">
              <div className="flex items-start justify-between">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${integration.connected ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-50 text-slate-400'}`}>
                  <Icon className="w-7 h-7" />
                </div>
                {integration.connected ? (
                  <span className="flex items-center gap-1 text-xs font-medium text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                    <Check className="w-3 h-3" /> Connected
                  </span>
                ) : (
                  <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                    Disconnected
                  </span>
                )}
              </div>
              
              <div>
                <h3 className="font-bold text-slate-800 text-lg mb-1">{integration.name}</h3>
                <p className="text-sm text-slate-500 line-clamp-2">{integration.description}</p>
              </div>

              <div className="mt-auto pt-4">
                <button
                  onClick={() => toggleConnection(integration.id)}
                  className={`w-full py-2.5 rounded-xl font-medium transition-colors ${
                    integration.connected
                      ? 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                      : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm shadow-indigo-200'
                  }`}
                >
                  {integration.connected ? 'Manage Settings' : 'Connect'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
