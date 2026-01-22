
import React, { useState, useEffect } from 'react';
import { Users, ClipboardList, CheckCircle, XCircle, Settings, Search, Filter, Ban, ShieldCheck, PlusCircle, Trash2, RefreshCw, AlertTriangle, Save, Headset } from 'lucide-react';
import { UserProfile, WithdrawalRequest, UserStatus, SystemConfig } from '../types';
import { api } from '../services/api';

interface AdminPanelProps {
  users: UserProfile[];
  withdrawals: WithdrawalRequest[];
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onUpdateBalance: (userId: string, amount: number) => void;
  onSetStatus: (userId: string, status: UserStatus) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ users, withdrawals, onApprove, onReject, onUpdateBalance, onSetStatus }) => {
  const [activeTab, setActiveTab] = useState<'users' | 'requests' | 'settings'>('users');
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [depositValue, setDepositValue] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState<string | null>(null);
  const [config, setConfig] = useState<SystemConfig | null>(null);
  const [newSupportContact, setNewSupportContact] = useState('');

  useEffect(() => {
    api.config.get().then(c => {
      setConfig(c);
      setNewSupportContact(c.supportContact);
    });
  }, []);

  const pendingWithdrawals = withdrawals.filter(w => w.status === 'pending');
  const traders = users.filter(u => u.role === 'trader');

  const handleDeposit = (userId: string) => {
    const val = parseFloat(depositValue);
    if (!isNaN(val) && val > 0) {
      onUpdateBalance(userId, val);
      setEditingUserId(null);
      setDepositValue('');
    }
  };

  const saveSettings = async () => {
    if (newSupportContact) {
      const updated = await api.config.update({ supportContact: newSupportContact });
      setConfig(updated);
      alert('System settings updated successfully.');
    }
  };

  const wrapAction = async (id: string, action: (id: string) => Promise<void> | void) => {
    setIsProcessing(id);
    try {
      await action(id);
    } finally {
      setIsProcessing(null);
    }
  };

  return (
    <div className="pt-28 pb-12 max-w-7xl mx-auto px-6 space-y-10 animate-in fade-in duration-700">
      {/* Admin Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
             <div className="p-3 bg-black text-white rounded-2xl">
                <ShieldCheck size={24} />
             </div>
             <div>
                <h1 className="text-4xl font-bold tracking-tight">Admin Terminal</h1>
                <p className="text-gray-400 font-medium">Sovereign Oversight & Capital Verification</p>
             </div>
          </div>
        </div>
        
        <div className="flex bg-gray-50 p-1.5 rounded-2xl">
          <button 
            onClick={() => setActiveTab('users')}
            className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${activeTab === 'users' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <Users size={16} /> Traders
          </button>
          <button 
            onClick={() => setActiveTab('requests')}
            className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${activeTab === 'requests' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <ClipboardList size={16} /> Requests
            {pendingWithdrawals.length > 0 && <span className="bg-red-500 text-white w-4 h-4 rounded-full text-[8px] flex items-center justify-center">{pendingWithdrawals.length}</span>}
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${activeTab === 'settings' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <Settings size={16} /> Settings
          </button>
        </div>
      </div>

      {activeTab === 'users' && (
        <section className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold flex items-center gap-3">Traders Registry</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {traders.map((trader) => (
              <div key={trader.id} className={`bg-white border ${trader.status === 'suspended' ? 'border-red-100 bg-red-50/10' : 'border-gray-50'} rounded-[40px] p-10 card-shadow space-y-6 relative overflow-hidden group`}>
                <div className="flex justify-between items-start">
                  <div className="flex items-center space-x-4">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-xl ${trader.status === 'suspended' ? 'bg-red-100 text-red-500' : 'bg-gray-900 text-white'}`}>
                      {trader.email[0].toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 truncate max-w-[180px]">{trader.email}</h3>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{trader.id}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6 py-6 border-y border-gray-50">
                  <div className="space-y-1">
                    <p className="text-[10px] text-gray-400 font-bold uppercase">Deposited</p>
                    <p className="font-mono font-bold text-gray-900">${trader.depositedBalance.toLocaleString()}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] text-gray-400 font-bold uppercase">Locked</p>
                    <p className="font-mono font-bold text-amber-500">${trader.lockedBalance.toLocaleString()}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {editingUserId === trader.id ? (
                    <div className="space-y-3 animate-in zoom-in">
                       <label className="text-[10px] font-bold text-gray-400 uppercase">Amount to Credit (USD)</label>
                       <div className="flex gap-2">
                          <input 
                            autoFocus
                            type="number"
                            value={depositValue}
                            onChange={(e) => setDepositValue(e.target.value)}
                            className="flex-1 bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 text-sm font-bold focus:outline-none"
                            placeholder="0.00"
                          />
                          <button onClick={() => handleDeposit(trader.id)} className="bg-green-500 text-white p-2 rounded-xl hover:bg-green-600"><CheckCircle size={18}/></button>
                          <button onClick={() => setEditingUserId(null)} className="bg-gray-100 text-gray-500 p-2 rounded-xl"><XCircle size={18}/></button>
                       </div>
                    </div>
                  ) : (
                    <button 
                      onClick={() => setEditingUserId(trader.id)}
                      className="w-full py-4 bg-green-50 text-green-600 hover:bg-green-600 hover:text-white font-bold rounded-2xl transition-all text-xs uppercase tracking-widest flex items-center justify-center gap-2"
                    >
                      <PlusCircle size={16} /> Manual Credit (Deposit)
                    </button>
                  )}
                  
                  <button 
                    onClick={() => onSetStatus(trader.id, trader.status === 'active' ? 'suspended' : 'active')}
                    className={`w-full py-4 font-bold rounded-2xl transition-all text-xs uppercase tracking-widest border ${trader.status === 'active' ? 'border-red-100 text-red-500 hover:bg-red-50' : 'bg-black text-white hover:bg-gray-800'}`}
                  >
                    {trader.status === 'active' ? 'Suspend Access' : 'Restore Access'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {activeTab === 'requests' && (
        <section className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
          <div className="bg-white border border-gray-100 rounded-[40px] overflow-hidden card-shadow">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400">Timestamp</th>
                  <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400">Merchant</th>
                  <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400">Amount</th>
                  <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {pendingWithdrawals.length === 0 ? (
                  <tr><td colSpan={4} className="py-20 text-center text-gray-400 font-bold">No pending requests found.</td></tr>
                ) : (
                  pendingWithdrawals.map(w => (
                    <tr key={w.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-8 py-6 text-sm font-bold text-gray-900">{new Date(w.createdAt).toLocaleDateString()}</td>
                      <td className="px-8 py-6 font-bold text-sm text-gray-900">{w.userEmail}</td>
                      <td className="px-8 py-6 font-mono font-bold text-gray-900">${w.amount.toLocaleString()}</td>
                      <td className="px-8 py-6 text-right space-x-2">
                        <button 
                          disabled={isProcessing === w.id}
                          onClick={() => wrapAction(w.id, onApprove)}
                          className="px-4 py-2 bg-green-500 text-white rounded-xl text-xs font-bold hover:bg-green-600 disabled:opacity-50"
                        >Approve</button>
                        <button 
                          disabled={isProcessing === w.id}
                          onClick={() => wrapAction(w.id, onReject)}
                          className="px-4 py-2 bg-red-50 text-red-500 rounded-xl text-xs font-bold hover:bg-red-500 hover:text-white disabled:opacity-50"
                        >Reject</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {activeTab === 'settings' && (
        <section className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
          <div className="bg-white border border-gray-100 rounded-[40px] p-12 card-shadow max-w-2xl space-y-10">
            <div className="flex items-center gap-4 border-b border-gray-50 pb-8">
               <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center">
                  <Headset size={32} />
               </div>
               <div>
                  <h2 className="text-2xl font-bold">System Configuration</h2>
                  <p className="text-gray-400 font-medium">Global support and transaction parameters</p>
               </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-3">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Support Contact Detail</label>
                <div className="relative">
                  <Headset className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                  <input 
                    type="text" 
                    value={newSupportContact}
                    onChange={(e) => setNewSupportContact(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-14 pr-5 text-gray-900 font-bold focus:outline-none"
                    placeholder="e.g. @DvarahXSupport on Telegram"
                  />
                </div>
                <p className="text-[10px] text-gray-400 font-medium px-1">
                  * This contact info will be shown to users when they click "Deposit" on their dashboard.
                </p>
              </div>

              <button 
                onClick={saveSettings}
                className="w-full py-5 bg-black text-white font-bold rounded-2xl shadow-xl shadow-black/10 hover:bg-gray-800 transition-all flex items-center justify-center gap-2"
              >
                <Save size={18} /> Update Global Settings
              </button>
            </div>

            <div className="pt-8 border-t border-gray-100 flex items-center gap-4">
              <button 
                onClick={() => api.system.resetDatabase()}
                className="px-6 py-3 border border-red-100 text-red-500 rounded-xl hover:bg-red-50 text-xs font-bold uppercase tracking-widest flex items-center gap-2"
              >
                <RefreshCw size={14} /> Factory Reset Database
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default AdminPanel;
