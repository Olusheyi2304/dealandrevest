"use client";
import React from 'react';
import AdminPanel from '@/components/AdminPanel';
import { useApp } from '@/context/AppContext';

export default function AdminPage() {
  const { currentUser, users, withdrawals, handleApprove, handleReject, handleUpdateBalance, handleSetStatus } = useApp();

  if (!currentUser || currentUser.role !== 'admin') {
     return (
        <div className="flex items-center justify-center min-h-screen">
            <p className="text-xl text-red-500 font-bold">Access Denied. Admin privileges required.</p>
        </div>
    );
  }

  return (
    <AdminPanel 
      users={users} 
      withdrawals={withdrawals} 
      onApprove={handleApprove} 
      onReject={handleReject} 
      onUpdateBalance={handleUpdateBalance} 
      onSetStatus={handleSetStatus} 
    />
  );
}
