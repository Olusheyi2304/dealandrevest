
"use client";

import React, { useState } from 'react';
import { ChevronDown, X, BarChart, Activity, Layers, Repeat } from 'lucide-react';
import { CryptoAsset } from '../types';

const ALL_ASSETS: CryptoAsset[] = [
  { symbol: 'BTC', name: 'Bitcoin', price: 43250.50, change24h: 2.94, marketCap: '845.68B', volume24h: '28.46B', supply: '19.5M BTC', color: 'orange' },
  { symbol: 'ETH', name: 'Ethereum', price: 2287.35, change24h: -1.94, marketCap: '274.57B', volume24h: '15.68B', supply: '120.2M ETH', color: 'indigo' },
  { symbol: 'USDT', name: 'Tether', price: 1.00, change24h: 0.01, marketCap: '91.23B', volume24h: '45.68B', supply: '91.2B USDT', color: 'emerald' },
  { symbol: 'SOL', name: 'Solana', price: 98.76, change24h: 5.81, marketCap: '42.45B', volume24h: '3.12B', supply: '433M SOL', color: 'purple' },
];

const ExchangePage: React.FC = () => {
  const [selected, setSelected] = useState<(string | null)[]>(['BTC', 'ETH', null, null]);

  const handleSelect = (idx: number, symbol: string) => {
    const next = [...selected];
    next[idx] = symbol;
    setSelected(next);
  };

  const removeSelect = (idx: number) => {
    const next = [...selected];
    next[idx] = null;
    setSelected(next);
  };

  return (
    <div className="pt-24 pb-12 px-6 max-w-[1400px] mx-auto space-y-12">
      <div className="flex flex-col space-y-4">
        <div className="flex items-center space-x-4">
          <button className="p-3 bg-white border border-gray-100 rounded-xl card-shadow">
            <X size={24} className="text-gray-400" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Compare Assets</h1>
            <p className="text-gray-500 font-medium">Analyze and compare different cryptocurrencies side by side</p>
          </div>
        </div>
      </div>

      {/* Selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {selected.map((symbol, idx) => (
          <div key={idx} className="relative group">
            <select 
              value={symbol || ''}
              onChange={(e) => handleSelect(idx, e.target.value)}
              className="w-full bg-white border border-gray-100 rounded-2xl py-4 px-5 appearance-none text-gray-700 font-bold focus:outline-none focus:ring-2 focus:ring-blue-500/20 card-shadow cursor-pointer"
            >
              <option value="">Select Crypto {idx + 1}</option>
              {ALL_ASSETS.map(a => (
                <option key={a.symbol} value={a.symbol}>{a.name} ({a.symbol})</option>
              ))}
            </select>
            <ChevronDown size={18} className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        ))}
      </div>

      {/* Comparison Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 min-h-[500px]">
        {selected.map((symbol, idx) => {
          const asset = ALL_ASSETS.find(a => a.symbol === symbol);
          if (!asset) return (
            <div key={idx} className="bg-gray-50 border border-dashed border-gray-200 rounded-[32px] flex flex-col items-center justify-center p-8 text-gray-400 space-y-2 opacity-50">
              <Layers size={40} />
              <p className="font-bold">Select asset to compare</p>
            </div>
          );

          return (
            <div key={idx} className="bg-white border border-gray-50 rounded-[32px] p-8 card-shadow space-y-8 animate-in fade-in duration-300">
               <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center text-2xl font-bold text-gray-900 border border-gray-100">
                  {asset.symbol[0]}
                </div>
                <div>
                  <h3 className="text-2xl font-bold">{asset.name}</h3>
                  <p className="text-gray-400 font-medium">{asset.symbol}</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                   <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Performance</span>
                      <span className={`text-xs font-bold ${asset.change24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                        {asset.change24h > 0 ? '+' : ''}{asset.change24h}%
                      </span>
                   </div>
                   <div className="w-full bg-gray-200 h-1 rounded-full overflow-hidden">
                      <div className={`h-full ${asset.change24h >= 0 ? 'bg-green-400' : 'bg-red-400'}`} style={{ width: `${Math.min(100, Math.abs(asset.change24h) * 10)}%` }}></div>
                   </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <Metric label="Price" value={`$${asset.price.toLocaleString()}`} icon={BarChart} />
                  <Metric label="Market Cap" value={`$${asset.marketCap}`} icon={Layers} />
                  <Metric label="Volume 24h" value={`$${asset.volume24h}`} icon={Activity} />
                  <Metric label="Total Supply" value={asset.supply || 'N/A'} icon={Repeat} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Metric = ({ label, value, icon: Icon }: { label: string, value: string, icon: any }) => (
  <div className="flex items-center justify-between py-4 border-b border-gray-50">
    <div className="flex items-center space-x-3 text-gray-400">
      <Icon size={16} />
      <span className="text-sm font-semibold">{label}</span>
    </div>
    <span className="text-sm font-bold text-gray-900 font-mono">{value}</span>
  </div>
);

export default ExchangePage;
