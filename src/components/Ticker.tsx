
import React, { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { CryptoPrice } from '../types';

const MOCK_PRICES: CryptoPrice[] = [
  { symbol: 'BTC', name: 'Bitcoin', price: 64231.50, change24h: 2.45 },
  { symbol: 'ETH', name: 'Ethereum', price: 3452.20, change24h: -1.2 },
  { symbol: 'SOL', name: 'Solana', price: 145.67, change24h: 5.8 },
  { symbol: 'BNB', name: 'Binance', price: 580.40, change24h: 0.5 },
  { symbol: 'ADA', name: 'Cardano', price: 0.45, change24h: -2.1 },
  { symbol: 'XRP', name: 'Ripple', price: 0.61, change24h: 1.2 },
];

const Ticker: React.FC = () => {
  const [prices, setPrices] = useState<CryptoPrice[]>(MOCK_PRICES);

  useEffect(() => {
    const interval = setInterval(() => {
      setPrices(prev => prev.map(p => ({
        ...p,
        price: p.price * (1 + (Math.random() * 0.002 - 0.001)),
        change24h: p.change24h + (Math.random() * 0.1 - 0.05)
      })));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-black/40 border-y border-white/5 backdrop-blur-sm overflow-hidden whitespace-nowrap py-3">
      <div className="flex animate-marquee items-center space-x-12">
        {[...prices, ...prices].map((p, i) => (
          <div key={i} className="inline-flex items-center space-x-3 group cursor-default">
            <span className="text-gray-400 font-bold tracking-wider">{p.symbol}</span>
            <span className="text-white font-mono font-medium">${p.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            <span className={`flex items-center text-sm ${p.change24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {p.change24h >= 0 ? <TrendingUp size={14} className="mr-1" /> : <TrendingDown size={14} className="mr-1" />}
              {Math.abs(p.change24h).toFixed(2)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Ticker;
