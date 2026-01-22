"use client";
import React from 'react';
import Dashboard from '@/components/Dashboard';
import { useApp } from '@/context/AppContext';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const { currentUser, withdrawals, handleWithdraw, setShowAuth } = useApp();
  const router = useRouter();

  if (!currentUser) {
     return (
        <div className="flex flex-col items-center justify-center min-h-screen space-y-4">
            <p className="text-xl text-gray-600">Please log in to view the dashboard.</p>
            <button 
                onClick={() => setShowAuth(true)}
                className="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800"
            >
                Login
            </button>
        </div>
    );
  }

  return (
    <Dashboard 
      user={currentUser} 
      withdrawals={withdrawals} 
      onWithdraw={handleWithdraw} 
    />
  );
}
