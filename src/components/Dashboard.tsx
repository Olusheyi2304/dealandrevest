
"use client";

import React, { useState, useEffect } from 'react';
import { Wallet, ArrowUpCircle, Clock, History, ExternalLink, AlertCircle, CheckCircle2, Ban, PlusCircle, Headset, X, MessageSquare } from 'lucide-react';
import { UserProfile, WithdrawalRequest, SystemConfig } from '../types';
import { api } from '../services/api';

interface DashboardProps {
  user: UserProfile;
  withdrawals: WithdrawalRequest[];
  onWithdraw: (amount: number, address: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, withdrawals, onWithdraw }) => {
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [walletAddress, setWalletAddress] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [config, setConfig] = useState<SystemConfig | null>(null);

  useEffect(() => {
    api.config.get().then(setConfig);
  }, []);

  const userWithdrawals = withdrawals.filter(w => w.userId === user.id);
  const isSuspended = user.status === 'suspended';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSuspended) return;
    
    setError('');
    setSuccess('');

    const amount = parseFloat(withdrawAmount);
    if (isNaN(amount) || amount <= 0) {
      setError('Please enter a valid amount.');
      return;
    }

    if (amount > user.depositedBalance) {
      setError('Insufficient deposited balance.');
      return;
    }

    if (!walletAddress || walletAddress.length < 20) {
      setError('Invalid wallet address.');
      return;
    }

    onWithdraw(amount, walletAddress);
    setWithdrawAmount('');
    setWalletAddress('');
    setSuccess('Withdrawal request submitted for approval!');
    
    setTimeout(() => setSuccess(''), 5000);
  };

  return (
    <div className="pt-28 pb-12 max-w-[1400px] mx-auto px-6 space-y-8 animate-in fade-in duration-500">
      {isSuspended && (
        <div className="bg-red-50 border-2 border-red-100 rounded-[32px] p-8 flex flex-col md:flex-row items-center gap-6 animate-pulse">
          <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center text-red-500 shrink-0">
            <Ban size={32} />
          </div>
          <div className="space-y-1 text-center md:text-left">
            <h2 className="text-xl font-bold text-red-600 uppercase tracking-tight">Account Restricted</h2>
            <p className="text-red-500 font-medium">Your account has been suspended by administration. Trading and withdrawals are temporarily disabled. Please contact support@dvarahx.com for verification.</p>
          </div>
        </div>
      )}

      {/* Deposit Information Modal */}
      {showDepositModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowDepositModal(false)} />
          <div className="relative w-full max-w-lg bg-white rounded-[40px] shadow-2xl overflow-hidden animate-in zoom-in duration-300">
            <div className="p-10 text-center space-y-8">
              <div className="flex justify-end">
                <button onClick={() => setShowDepositModal(false)} className="p-2 hover:bg-gray-100 rounded-xl">
                  <X size={20} className="text-gray-400" />
                </button>
              </div>
              
              <div className="w-20 h-20 bg-blue-50 text-blue-500 rounded-3xl flex items-center justify-center mx-auto">
                <Headset size={40} />
              </div>
              
              <div className="space-y-4">
                <h3 className="text-3xl font-bold text-gray-900 tracking-tight">Direct Deposit</h3>
                <p className="text-gray-500 font-medium leading-relaxed px-6">
                  To ensure maximum security and instant settlement, all institutional deposits are handled via our dedicated support desk.
                </p>
              </div>

              <div className="bg-gray-50 border border-gray-100 p-8 rounded-[32px] space-y-3">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Authorized Support Contact</p>
                <div className="flex items-center justify-center gap-3">
                  <MessageSquare className="text-blue-500" size={24} />
                  <p className="text-2xl font-mono font-bold text-gray-900">{config?.supportContact || 'Verifying contact...'}</p>
                </div>
              </div>

              <button 
                onClick={() => setShowDepositModal(false)}
                className="w-full py-5 bg-black text-white font-bold rounded-2xl shadow-xl shadow-black/10 hover:bg-gray-800 transition-all"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-100 p-10 rounded-[40px] card-shadow relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50/50 rounded-bl-full -mr-10 -mt-10 group-hover:scale-110 transition-transform"></div>
              <div className="flex items-center justify-between mb-6 relative">
                <div className="flex items-center space-x-3 text-blue-500">
                  <Wallet size={20} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Deposited Balance</span>
                </div>
                <button 
                  onClick={() => setShowDepositModal(true)}
                  className="px-4 py-2 bg-blue-500 text-white text-[10px] font-bold uppercase tracking-widest rounded-xl hover:bg-blue-600 transition-all flex items-center gap-2"
                >
                  <PlusCircle size={14} /> Deposit
                </button>
              </div>
              <div className="space-y-1 relative">
                <h2 className="text-5xl font-mono font-bold text-gray-900">${user.depositedBalance.toLocaleString()}</h2>
                <p className="text-sm text-gray-400 font-medium">Available Assets</p>
              </div>
            </div>
            
            <div className="bg-white border border-gray-100 p-10 rounded-[40px] card-shadow relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50/50 rounded-bl-full -mr-10 -mt-10 group-hover:scale-110 transition-transform"></div>
              <div className="flex items-center space-x-3 text-amber-500 mb-6 relative">
                <Clock size={20} />
                <span className="text-[10px] font-bold uppercase tracking-widest">Locked Amount</span>
              </div>
              <div className="space-y-1 relative">
                <h2 className="text-5xl font-mono font-bold text-gray-900">${user.lockedBalance.toLocaleString()}</h2>
                <p className="text-sm text-gray-400 font-medium">In-Transit / Pending</p>
              </div>
            </div>
          </div>

          {/* Withdrawal Form */}
          <div className={`bg-white border border-gray-100 p-10 rounded-[40px] card-shadow transition-opacity ${isSuspended ? 'opacity-50 pointer-events-none' : ''}`}>
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center space-x-3">
                <ArrowUpCircle className="text-blue-500" size={24} />
                <h3 className="text-2xl font-bold text-gray-900 tracking-tight">Withdraw Funds</h3>
              </div>
            </div>
            
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-500 rounded-2xl flex items-center space-x-2 font-bold text-sm">
                <AlertCircle size={18} />
                <span>{error}</span>
              </div>
            )}
            
            {success && (
              <div className="mb-6 p-4 bg-green-50 border border-green-100 text-green-500 rounded-2xl flex items-center space-x-2 font-bold text-sm">
                <CheckCircle2 size={18} />
                <span>{success}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Amount (USD)</label>
                  <div className="relative">
                    <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 font-bold">$</span>
                    <input 
                      type="number" 
                      step="0.01"
                      disabled={isSuspended}
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-10 pr-5 text-gray-900 font-mono font-bold focus:outline-none focus:ring-2 focus:ring-blue-500/10 transition-all"
                      placeholder="0.00"
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Destination Wallet</label>
                  <input 
                    type="text" 
                    disabled={isSuspended}
                    value={walletAddress}
                    onChange={(e) => setWalletAddress(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-5 text-gray-900 font-mono text-sm font-bold focus:outline-none focus:ring-2 focus:ring-blue-500/10 transition-all"
                    placeholder="0x71C...8976F"
                  />
                </div>
              </div>
              
              <button 
                type="submit"
                disabled={isSuspended}
                className="w-full py-5 bg-black hover:bg-gray-800 text-white font-bold rounded-2xl transition-all shadow-xl shadow-black/10 active:scale-[0.98] disabled:bg-gray-200 disabled:shadow-none"
              >
                Submit Withdrawal Request
              </button>
            </form>
          </div>
        </div>

        {/* Transaction History */}
        <div className="bg-white border border-gray-100 p-10 rounded-[40px] card-shadow">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center space-x-3">
              <History className="text-gray-400" size={24} />
              <h3 className="text-xl font-bold text-gray-900 tracking-tight">Recent Activity</h3>
            </div>
          </div>
          
          <div className="space-y-5">
            {userWithdrawals.length === 0 ? (
              <div className="text-center py-20 text-gray-400 space-y-2">
                <History size={40} className="mx-auto opacity-20" />
                <p className="font-bold">No transactions found</p>
              </div>
            ) : (
              userWithdrawals.sort((a,b) => b.createdAt - a.createdAt).map((w) => (
                <div key={w.id} className="p-6 bg-gray-50 border border-gray-100 rounded-[24px] space-y-4 hover:border-blue-100 transition-colors">
                  <div className="flex justify-between items-center">
                    <span className="font-mono font-bold text-lg text-gray-900">${w.amount.toLocaleString()}</span>
                    <span className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${
                      w.status === 'pending' ? 'bg-amber-100 text-amber-600' :
                      w.status === 'approved' ? 'bg-green-100 text-green-600' :
                      'bg-red-100 text-red-600'
                    }`}>
                      {w.status}
                    </span>
                  </div>
                  <div className="flex justify-between items-end border-t border-gray-100 pt-4">
                    <div className="text-[10px] text-gray-400 space-y-1 font-bold">
                      <p>{new Date(w.createdAt).toLocaleDateString()} {new Date(w.createdAt).toLocaleTimeString()}</p>
                      <p className="font-mono text-gray-300">{w.walletAddress.substring(0, 10)}...</p>
                    </div>
                    <ExternalLink size={16} className="text-gray-300 cursor-pointer hover:text-black transition-colors" />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
