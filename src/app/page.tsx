"use client";
import React from 'react';
import LandingPage from '@/components/LandingPage';
import { useApp } from '@/context/AppContext';
import { useRouter } from 'next/navigation';

export default function Page() {
  const { setShowAuth, currentUser } = useApp();
  const router = useRouter();

  const handleGetStarted = () => {
    if (currentUser) {
      router.push('/dashboard');
    } else {
      setShowAuth(true);
    }
  };

  return <LandingPage onGetStarted={handleGetStarted} />;
}
