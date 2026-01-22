
import React from 'react';
import Ticker from './Ticker';
import { ArrowRight, Shield, Zap, Globe, BarChart3 } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  return (
    <div className="pt-24 min-h-screen">
      <Ticker />
      
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 lg:py-32 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">Live Exchange Status: Operational</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
            The Future of <br />
            <span className="text-gradient">Institutional</span> <br />
            Crypto Trading.
          </h1>
          
          <p className="text-xl text-gray-400 max-w-lg leading-relaxed">
            DvarahXCoins provides high-liquidity, low-latency trading infrastructure for sophisticated investors. Secure your digital assets in the world's most trusted ecosystem.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={onGetStarted}
              className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all flex items-center justify-center space-x-2 shadow-xl shadow-blue-600/20"
            >
              <span>Get Started Now</span>
              <ArrowRight size={20} />
            </button>
            <button className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl transition-all border border-white/10">
              View Institutions
            </button>
          </div>
        </div>
        
        <div className="relative">
          <div className="absolute -inset-4 bg-blue-500/20 blur-3xl rounded-full"></div>
          <div className="relative glass-card p-8 rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
            <div className="flex justify-between items-center mb-10">
              <h3 className="font-bold text-xl">Market Outlook</h3>
              <BarChart3 className="text-blue-400" />
            </div>
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${i === 1 ? 'from-orange-400 to-yellow-500' : i === 2 ? 'from-blue-400 to-indigo-500' : 'from-green-400 to-emerald-500'} flex items-center justify-center text-white font-bold`}>
                      {i === 1 ? 'B' : i === 2 ? 'E' : 'S'}
                    </div>
                    <div>
                      <p className="font-bold">{i === 1 ? 'Bitcoin' : i === 2 ? 'Ethereum' : 'Solana'}</p>
                      <p className="text-xs text-gray-400">Vol: $2.4B</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-mono font-bold">{i === 1 ? '$64k' : i === 2 ? '$3.4k' : '$145'}</p>
                    <p className={`text-xs ${i % 2 === 0 ? 'text-red-400' : 'text-green-400'}`}>{i % 2 === 0 ? '-1.2%' : '+2.4%'}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-black/50 py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl lg:text-5xl font-bold">Why DvarahXCoins?</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Built for security, engineered for performance, designed for trust.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass-card p-8 rounded-3xl space-y-4 hover:border-blue-500/30 transition-colors group">
              <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                <Shield size={28} />
              </div>
              <h3 className="text-xl font-bold">Cold Storage</h3>
              <p className="text-gray-400 leading-relaxed">98% of digital assets are stored offline in multi-signature cold wallets, distributed globally.</p>
            </div>
            
            <div className="glass-card p-8 rounded-3xl space-y-4 hover:border-blue-500/30 transition-colors group">
              <div className="w-14 h-14 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
                <Zap size={28} />
              </div>
              <h3 className="text-xl font-bold">Instant Execution</h3>
              <p className="text-gray-400 leading-relaxed">Our proprietary matching engine handles over 1 million transactions per second with sub-millisecond latency.</p>
            </div>
            
            <div className="glass-card p-8 rounded-3xl space-y-4 hover:border-blue-500/30 transition-colors group">
              <div className="w-14 h-14 bg-green-500/10 rounded-2xl flex items-center justify-center text-green-400 group-hover:scale-110 transition-transform">
                <Globe size={28} />
              </div>
              <h3 className="text-xl font-bold">Global Compliance</h3>
              <p className="text-gray-400 leading-relaxed">Fully regulated and licensed across 50+ jurisdictions, ensuring your capital is handled with legal integrity.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Quote */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <blockquote className="text-2xl lg:text-4xl font-light italic text-gray-300 leading-relaxed">
          "The most transparent withdrawal system in the crypto space. My funds are either available or locked in a verifiable queue. No hidden delays, just pure oversight."
        </blockquote>
        <div className="mt-8">
          <div className="w-12 h-12 bg-white/10 rounded-full mx-auto mb-4"></div>
          <p className="font-bold">Marcus Chen</p>
          <p className="text-sm text-gray-500">Chief Investment Officer, Veritas Capital</p>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
