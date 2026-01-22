"use client";
import React from 'react';
import { useApp } from '@/context/AppContext';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';

export default function ToastContainer() {
  const { toasts } = useApp();
  
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-8 right-8 z-[200] space-y-4 flex flex-col items-end">
      {toasts.map(toast => (
        <div 
          key={toast.id} 
          className={`flex items-center gap-4 p-5 rounded-3xl shadow-2xl border animate-in slide-in-from-right duration-300 min-w-[320px] ${
            toast.type === 'success' ? 'bg-white border-green-100' : 
            toast.type === 'error' ? 'bg-white border-red-100' : 
            'bg-white border-blue-100'
          }`}
        >
          <div className={`p-2 rounded-xl ${
            toast.type === 'success' ? 'bg-green-50 text-green-500' : 
            toast.type === 'error' ? 'bg-red-50 text-red-500' : 
            'bg-blue-50 text-blue-500'
          }`}>
            {toast.type === 'success' && <CheckCircle2 size={20} />}
            {toast.type === 'error' && <AlertCircle size={20} />}
            {toast.type === 'info' && <Info size={20} />}
          </div>
          <div className="flex-1">
             <p className="font-medium text-gray-900">{toast.message}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
