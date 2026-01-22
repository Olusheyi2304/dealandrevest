
"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { Search, Filter, TrendingUp, TrendingDown, ShoppingCart, DollarSign, ArrowLeft, BarChart3, PieChart, Activity, Clock, Layers, Repeat } from 'lucide-react';
import { CryptoAsset, UserProfile } from '../types';

interface MarketPageProps {
  user: UserProfile | null;
}

const ASSETS: CryptoAsset[] = [
  { symbol: 'BTC', name: 'Bitcoin', price: 43250.50, change24h: 2.94, marketCap: '845.68B', volume24h: '28.46B', color: 'orange' },
  { symbol: 'ETH', name: 'Ethereum', price: 2287.35, change24h: -1.94, marketCap: '274.57B', volume24h: '15.68B', color: 'indigo' },
  { symbol: 'USDT', name: 'Tether', price: 1.00, change24h: 0.01, marketCap: '91.23B', volume24h: '45.68B', color: 'emerald' },
  { symbol: 'BNB', name: 'Binance Coin', price: 312.45, change24h: 2.93, marketCap: '48.12B', volume24h: '1.24B', color: 'yellow' },
  { symbol: 'SOL', name: 'Solana', price: 98.76, change24h: 5.81, marketCap: '42.45B', volume24h: '3.12B', color: 'purple' },
  { symbol: 'XRP', name: 'Ripple', price: 0.6234, change24h: -3.62, marketCap: '33.91B', volume24h: '1.15B', color: 'blue' },
];

const SkeletonCard: React.FC = () => (
  <div className="bg-white border border-gray-50 rounded-[32px] p-8 card-shadow animate-pulse">
    <div className="flex items-center space-x-4 mb-6">
      <div className="w-14 h-14 rounded-full bg-gray-200"></div>
      <div className="space-y-2">
        <div className="h-5 bg-gray-200 rounded w-16"></div>
        <div className="h-3 bg-gray-100 rounded w-24"></div>
      </div>
    </div>
    <div className="space-y-3 mb-8">
      <div className="h-10 bg-gray-200 rounded w-48"></div>
      <div className="h-4 bg-gray-100 rounded w-32"></div>
    </div>
    <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-50 mb-6">
      <div className="space-y-2">
        <div className="h-2 bg-gray-50 rounded w-12"></div>
        <div className="h-4 bg-gray-100 rounded w-20"></div>
      </div>
      <div className="space-y-2">
        <div className="h-2 bg-gray-50 rounded w-12"></div>
        <div className="h-4 bg-gray-100 rounded w-20"></div>
      </div>
    </div>
    <div className="flex space-x-3">
      <div className="h-12 bg-gray-200 rounded-xl flex-1"></div>
      <div className="h-12 bg-gray-200 rounded-xl flex-1"></div>
    </div>
  </div>
);

const PriceChart: React.FC<{ color: string }> = ({ color }) => {
  // Generate random path data for the chart
  const points = useMemo(() => {
    let current = 200;
    return Array.from({ length: 20 }).map((_, i) => {
      current += (Math.random() - 0.5) * 60;
      if (i === 19) current += 100; // Final sharp jump to match screenshot
      return `${i * 30},${current}`;
    }).join(' ');
  }, []);

  return (
    <div className="relative w-full h-[300px] border-l border-b border-gray-100 mt-8 mb-4">
      {/* Grid Lines */}
      <div className="absolute inset-0 grid grid-cols-10 grid-rows-5 pointer-events-none">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="border-t border-gray-100 border-dashed w-full h-full"></div>
        ))}
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="border-l border-gray-100 border-dashed w-full h-full"></div>
        ))}
      </div>
      
      {/* SVG Path */}
      <svg className="absolute inset-0 w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 570 400">
        <path 
          d={`M ${points}`} 
          fill="none" 
          stroke={color === 'orange' ? '#f59e0b' : color === 'indigo' ? '#6366f1' : '#10b981'} 
          strokeWidth="3" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />
        <path 
           d={`M ${points} L 570,400 L 0,400 Z`} 
           fill={`url(#gradient-${color})`} 
           opacity="0.1" 
        />
        <defs>
          <linearGradient id={`gradient-${color}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color === 'orange' ? '#f59e0b' : '#6366f1'} />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
      </svg>
      
      {/* Chart Footer Timestamps */}
      <div className="absolute -bottom-8 left-0 right-0 flex justify-between text-[10px] text-gray-400 font-bold uppercase tracking-wider">
        <span>03:03 PM</span>
        <span>07:46 PM</span>
        <span>11:27 PM</span>
        <span>04:15 AM</span>
        <span>09:17 AM</span>
        <span>02:20 PM</span>
      </div>
    </div>
  );
};

const MarketPage: React.FC<MarketPageProps> = ({ user }) => {
  const [loading, setLoading] = useState(true);
  const [selectedAsset, setSelectedAsset] = useState<CryptoAsset | null>(null);
  const [activeTab, setActiveTab] = useState<'chart' | 'stats'>('chart');
  const [timeframe, setTimeframe] = useState('24H');

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleAssetClick = (asset: CryptoAsset) => {
    setSelectedAsset(asset);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (selectedAsset) {
    return (
      <div className="pt-32 pb-12 px-6 max-w-[1400px] mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
        {/* Detail Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex items-center space-x-6">
            <button 
              onClick={() => setSelectedAsset(null)}
              className="p-3 hover:bg-gray-100 rounded-2xl transition-all text-gray-400"
            >
              <ArrowLeft size={24} />
            </button>
            <div className="flex items-center space-x-4">
              <div className="w-20 h-20 bg-gray-50 border border-gray-100 rounded-3xl flex items-center justify-center text-3xl font-bold shadow-sm">
                {selectedAsset.symbol[0]}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-4xl font-bold text-gray-900">{selectedAsset.name}</h1>
                  <span className="text-gray-400 font-bold">({selectedAsset.symbol})</span>
                </div>
                <div className="flex items-center gap-4 mt-2">
                  <span className="text-4xl font-mono font-bold">${selectedAsset.price.toLocaleString()}</span>
                  <div className={`flex items-center font-bold ${selectedAsset.change24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {selectedAsset.change24h >= 0 ? <TrendingUp size={18} className="mr-1" /> : <TrendingDown size={18} className="mr-1" />}
                    {selectedAsset.change24h}%
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Interface Grid */}
        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white border border-gray-100 rounded-[40px] p-10 card-shadow space-y-8">
              {/* Controls */}
              <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-gray-50 pb-8">
                <div className="flex bg-gray-50 p-1.5 rounded-2xl w-full md:w-auto">
                  <button 
                    onClick={() => setActiveTab('chart')}
                    className={`flex-1 md:flex-none px-8 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${activeTab === 'chart' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
                  >
                    <BarChart3 size={18} /> Price Chart
                  </button>
                  <button 
                    onClick={() => setActiveTab('stats')}
                    className={`flex-1 md:flex-none px-8 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${activeTab === 'stats' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
                  >
                    <Activity size={18} /> Statistics
                  </button>
                </div>
                
                <div className="flex items-center space-x-2">
                  {['1H', '24H', '7D', '30D', '1Y'].map(t => (
                    <button 
                      key={t}
                      onClick={() => setTimeframe(t)}
                      className={`w-12 h-10 rounded-xl text-xs font-bold transition-all border ${timeframe === t ? 'bg-black text-white border-black' : 'bg-white text-gray-400 border-gray-100 hover:border-gray-300'}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* View Content */}
              {activeTab === 'chart' ? (
                <div className="animate-in fade-in duration-300">
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Current Price</p>
                    <div className="flex items-center gap-3">
                      <h4 className="text-3xl font-mono font-bold">${(selectedAsset.price * 0.99).toLocaleString()}</h4>
                      <div className="text-green-500 font-bold text-xs flex items-center gap-1">
                        <TrendingUp size={14} /> {selectedAsset.symbol}
                      </div>
                    </div>
                  </div>
                  <PriceChart color={selectedAsset.color} />
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-8 animate-in fade-in duration-300 py-4">
                   <div className="space-y-6">
                      <StatItem icon={Layers} label="Market Cap" value={`$${selectedAsset.marketCap}`} />
                      <StatItem icon={Activity} label="Volume (24h)" value={`$${selectedAsset.volume24h}`} />
                      <StatItem icon={Repeat} label="Circulating Supply" value="19.5M BTC" />
                   </div>
                   <div className="space-y-6">
                      <StatItem icon={Clock} label="All Time High" value="$73,750.00" />
                      <StatItem icon={PieChart} label="Dominance" value="52.4%" />
                      <StatItem icon={BarChart3} label="Market Rank" value="#1" />
                   </div>
                </div>
              )}
            </div>
          </div>

          {/* Action Sidebar */}
          <div className="space-y-6">
            {!user ? (
               <div className="bg-white border border-gray-100 rounded-[40px] p-12 card-shadow flex flex-col items-center justify-center text-center space-y-4 min-h-[400px]">
                  <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-300 mb-2">
                     <Clock size={32} />
                  </div>
                  <p className="text-gray-400 font-medium">Please log in to start trading</p>
               </div>
            ) : (
              <div className="bg-white border border-gray-100 rounded-[40px] p-10 card-shadow space-y-8 animate-in slide-in-from-right duration-500">
                 <div className="space-y-2">
                    <h3 className="text-xl font-bold text-gray-900">Quick Trade</h3>
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-widest">Execution Engine Live</p>
                 </div>
                 
                 <div className="space-y-6">
                    <div className="space-y-3">
                       <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Order Type</label>
                       <div className="grid grid-cols-2 gap-2 bg-gray-50 p-1.5 rounded-2xl">
                          <button className="py-2 bg-white shadow-sm rounded-xl text-sm font-bold text-gray-900">Market</button>
                          <button className="py-2 text-sm font-bold text-gray-400 hover:text-gray-600">Limit</button>
                       </div>
                    </div>

                    <div className="space-y-3">
                       <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Amount to Spend (USD)</label>
                       <div className="relative">
                          <DollarSign className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                          <input type="number" placeholder="0.00" className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-5 text-gray-900 font-bold focus:outline-none" />
                       </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-4">
                       <button className="py-5 bg-green-500 hover:bg-green-600 text-white font-bold rounded-2xl shadow-xl shadow-green-500/20 transition-all active:scale-95">Buy {selectedAsset.symbol}</button>
                       <button className="py-5 bg-red-500 hover:bg-red-600 text-white font-bold rounded-2xl shadow-xl shadow-red-500/20 transition-all active:scale-95">Sell {selectedAsset.symbol}</button>
                    </div>
                 </div>

                 <div className="pt-6 border-t border-gray-50 flex items-center justify-between text-xs font-bold">
                    <span className="text-gray-400 uppercase tracking-widest">Available Balance</span>
                    <span className="text-gray-900 font-mono">${user.depositedBalance.toLocaleString()}</span>
                 </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-12 px-6 max-w-[1400px] mx-auto space-y-8 animate-in fade-in duration-500">
      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative flex-1 max-w-2xl w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search cryptocurrencies..." 
            className="w-full bg-white border border-gray-100 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all card-shadow"
          />
        </div>
        
        <div className="flex items-center space-x-2">
          <button className="p-2.5 bg-white border border-gray-100 rounded-xl card-shadow text-gray-500">
            <Filter size={20} />
          </button>
          <div className="flex bg-white border border-gray-100 rounded-xl p-1 card-shadow">
            {['Market Cap', 'Volume', 'Price', 'Change'].map((label, idx) => (
              <button 
                key={label}
                className={`px-4 py-2 rounded-lg text-sm font-bold ${idx === 0 ? 'bg-black text-white' : 'text-gray-500 hover:bg-gray-50'}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
        ) : (
          ASSETS.map((asset) => (
            <div 
              key={asset.symbol} 
              onClick={() => handleAssetClick(asset)}
              className="bg-white border border-gray-50 rounded-[32px] p-8 card-shadow hover:scale-[1.01] transition-all flex flex-col group cursor-pointer"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center space-x-4">
                  <div className={`w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center font-bold text-lg group-hover:bg-black group-hover:text-white transition-colors`}>
                    {asset.symbol[0]}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{asset.symbol}</h3>
                    <p className="text-sm text-gray-400 font-medium">{asset.name}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-1 mb-8">
                <h4 className="text-3xl font-bold font-mono tracking-tight">
                  ${asset.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}
                </h4>
                <div className="flex items-center space-x-3">
                  <div className={`flex items-center px-2 py-1 rounded-lg text-sm font-bold ${asset.change24h >= 0 ? 'bg-green-50 text-green-500' : 'bg-red-50 text-red-500'}`}>
                    {asset.change24h >= 0 ? <TrendingUp size={14} className="mr-1" /> : <TrendingDown size={14} className="mr-1" />}
                    {asset.change24h > 0 ? '+' : ''}{asset.change24h}%
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 py-6 border-y border-gray-50">
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Market Cap</p>
                  <p className="text-sm font-bold text-gray-700 font-mono">${asset.marketCap}</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Volume 24h</p>
                  <p className="text-sm font-bold text-gray-700 font-mono">${asset.volume24h}</p>
                </div>
              </div>

              {/* View Action */}
              <div className="mt-6">
                <button 
                  className="w-full py-4 bg-gray-50 hover:bg-black hover:text-white text-gray-900 font-bold rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2"
                >
                  <BarChart3 size={18} />
                  <span>View Analysis</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const StatItem = ({ label, value, icon: Icon }: { label: string, value: string, icon: any }) => (
  <div className="flex items-center justify-between p-5 bg-gray-50 rounded-2xl border border-gray-100">
    <div className="flex items-center space-x-3 text-gray-400">
      <Icon size={18} />
      <span className="text-xs font-bold uppercase tracking-widest">{label}</span>
    </div>
    <span className="font-mono font-bold text-gray-900">{value}</span>
  </div>
);

export default MarketPage;
