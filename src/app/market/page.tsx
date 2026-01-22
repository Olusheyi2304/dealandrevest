"use client";
import React from 'react';
import MarketPage from '@/components/MarketPage';
import { useApp } from '@/context/AppContext';

export default function Market() {
  const { currentUser } = useApp();
  return <MarketPage user={currentUser} />;
}
