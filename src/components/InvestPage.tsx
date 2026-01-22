
import React from 'react';
import { Search, Book, Clock, ArrowRight, Filter, Hash } from 'lucide-react';
import { Article } from '../types';

const ARTICLES: Article[] = [
  { id: '1', title: 'Understanding Blockchain', summary: 'Understanding the core technology behind cryptocurrencies and its decentralization potential.', category: 'Blockchain', readTime: '8 min', createdAt: '2 days ago' },
  { id: '2', title: 'The Rise of Smart Contracts', summary: 'Self-executing contracts with the terms written in code and their impact on traditional law.', category: 'Technology', readTime: '10 min', createdAt: '1 week ago' },
  { id: '3', title: 'Future of Decentralized Finance', summary: 'The future of financial services without intermediaries and its global scalability.', category: 'Finance', readTime: '12 min', createdAt: '3 days ago' },
  { id: '4', title: 'Advanced Trading Strategies', summary: 'Mastering technical analysis and psychological aspects of market movements.', category: 'Trading', readTime: '15 min', createdAt: '5 days ago' },
  { id: '5', title: 'Securing Your Digital Assets', summary: 'Essential practices for private key management and hardware wallet usage.', category: 'Security', readTime: '10 min', createdAt: '2 weeks ago' },
  { id: '6', title: 'Ethereum 2.0 Explained', summary: 'Proof of Stake and the future roadmap for the world’s most used programmable blockchain.', category: 'Technology', readTime: '11 min', createdAt: '4 days ago' },
];

const InvestPage: React.FC = () => {
  return (
    <div className="pt-24 pb-12 px-6 max-w-[1400px] mx-auto space-y-12">
      <div className="flex flex-col space-y-4">
        <div className="flex items-center space-x-4">
          <button className="p-3 bg-white border border-gray-100 rounded-xl card-shadow">
            <Book size={24} className="text-gray-900" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Learning Center</h1>
            <p className="text-gray-500 font-medium">Educational resources about blockchain, cryptocurrencies, and market strategies</p>
          </div>
        </div>
      </div>

      {/* Search and Category Filters */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="relative flex-1 max-w-2xl w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search articles..." 
            className="w-full bg-white border border-gray-100 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500/20 card-shadow transition-all"
          />
        </div>
        
        <div className="flex items-center space-x-2">
          <Filter size={18} className="text-gray-400 mr-2" />
          <div className="flex bg-white border border-gray-100 rounded-xl p-1 card-shadow">
            {['All', 'Blockchain', 'Technology', 'Finance', 'Trading', 'Security'].map((tag, idx) => (
              <button 
                key={tag}
                className={`px-4 py-2 rounded-lg text-sm font-bold ${idx === 0 ? 'bg-black text-white' : 'text-gray-500 hover:bg-gray-50'}`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Article Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {ARTICLES.map((article) => (
          <div key={article.id} className="bg-white border border-gray-100 rounded-[32px] p-8 card-shadow flex flex-col h-full hover:border-black transition-colors group cursor-pointer">
            <div className="flex items-center justify-between mb-8">
              <span className="px-4 py-1.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-bold text-gray-600">
                {article.category}
              </span>
              <div className="flex items-center space-x-2 text-gray-400 text-xs font-bold">
                <Clock size={14} />
                <span>{article.readTime}</span>
              </div>
            </div>

            <div className="flex-1 space-y-3">
              <h3 className="text-xl font-bold text-gray-900 group-hover:text-black transition-colors leading-tight">
                {article.title}
              </h3>
              <p className="text-gray-500 text-sm font-medium leading-relaxed">
                {article.summary}
              </p>
            </div>

            <div className="pt-8 mt-8 border-t border-gray-50 flex items-center justify-between">
              <button className="flex items-center space-x-2 text-sm font-bold text-gray-900 hover:translate-x-1 transition-transform">
                <span>Read More</span>
                <ArrowRight size={16} />
              </button>
              <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">{article.createdAt}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InvestPage;
