"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserProfile, WithdrawalRequest, UserStatus } from '../types';
import { api } from '../services/api';

interface Toast {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

interface AppContextType {
  currentUser: UserProfile | null;
  users: UserProfile[];
  withdrawals: WithdrawalRequest[];
  toasts: Toast[];
  showAuth: boolean;
  setShowAuth: (show: boolean) => void;
  setCurrentUser: (user: UserProfile | null) => void;
  addToast: (type: 'success' | 'error' | 'info', message: string) => void;
  handleAuthSuccess: (user: UserProfile) => void;
  handleLogout: () => void;
  refreshData: () => Promise<void>;
  handleWithdraw: (amount: number, address: string) => Promise<void>;
  handleApprove: (id: string) => Promise<void>;
  handleReject: (id: string) => Promise<void>;
  handleUpdateBalance: (userId: string, amount: number) => Promise<void>;
  handleSetStatus: (userId: string, status: UserStatus) => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [withdrawals, setWithdrawals] = useState<WithdrawalRequest[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [showAuth, setShowAuth] = useState(false);

  // Load Initial Data
  useEffect(() => {
    const fetchData = async () => {
      // In a real app, you might want to fetch this data server-side or lazily
      try {
        const allUsers = await api.users.getAll();
        setUsers(allUsers);
      } catch {
        setUsers([]);
      }

      try {
        const allWithdrawals = await api.withdrawals.getAll();
        setWithdrawals(allWithdrawals);
      } catch {
        setWithdrawals([]);
      }
      
      try {
        const { user } = await api.auth.getSession();
        if (user) {
          setCurrentUser(user);
        }
      } catch (error) {
        console.error('Failed to restore session:', error);
      }
    };
    fetchData();
  }, []);

  const addToast = (type: 'success' | 'error' | 'info', message: string) => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 5000);
  };

  const refreshData = async () => {
    try {
      const allUsers = await api.users.getAll();
      setUsers(allUsers);
    } catch {
      // Ignore if unauthorized (non-admin)
    }

    try {
      const allWithdrawals = await api.withdrawals.getAll();
      setWithdrawals(allWithdrawals);
    } catch {
      setWithdrawals([]);
    }
    
    try {
      const { user } = await api.auth.getSession();
      if (user) setCurrentUser(user);
    } catch (err) {
      console.error('Failed to refresh session:', err);
    }
  };

  const handleAuthSuccess = (user: UserProfile) => {
    setCurrentUser(user);
    addToast('success', `Welcome back, ${user.email}`);
    refreshData();
    // Navigation is handled by the component calling this, or use router here
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setCurrentUser(null);
    addToast('info', 'Securely logged out of ecosystem');
    // Navigation should be handled by the caller or use router
  };

  const handleWithdraw = async (amount: number, address: string) => {
    if (!currentUser) return;
    try {
      await api.withdrawals.create(currentUser.id, amount, address);
      addToast('success', 'Withdrawal request submitted for verification');
      await refreshData();
    } catch (err: any) {
      addToast('error', err.message);
    }
  };

  const handleApprove = async (id: string) => {
    try {
      await api.withdrawals.updateStatus(id, 'approved');
      addToast('success', 'Transaction verified and settled');
      await refreshData();
    } catch (err: any) {
      addToast('error', err.message);
    }
  };

  const handleReject = async (id: string) => {
    try {
      await api.withdrawals.updateStatus(id, 'rejected');
      addToast('info', 'Transaction rejected; assets returned to user');
      await refreshData();
    } catch (err: any) {
      addToast('error', err.message);
    }
  };

  const handleUpdateBalance = async (userId: string, amount: number) => {
    await api.users.updateBalance(userId, amount);
    addToast('success', amount > 0 ? 'Account credited successfully' : 'Account debited successfully');
    await refreshData();
  };

  const handleSetStatus = async (userId: string, status: UserStatus) => {
    await api.users.setStatus(userId, status);
    addToast(status === 'active' ? 'success' : 'error', `User account ${status}`);
    await refreshData();
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      users,
      withdrawals,
      toasts,
      showAuth,
      setShowAuth,
      setCurrentUser,
      addToast,
      handleApprove,
      handleReject,
      handleUpdateBalance,
      handleSetStatus,
      handleAuthSuccess,
      handleLogout,
      refreshData,
      handleWithdraw
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
