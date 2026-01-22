"use client";
import React from 'react';
import { Gamepad2 } from 'lucide-react';

export default function Game() {
  return (
    <div className="pt-32 min-h-screen px-6">
        <div className="max-w-7xl mx-auto text-center space-y-6">
            <div className="w-20 h-20 bg-gray-100 rounded-3xl flex items-center justify-center mx-auto mb-8">
                <Gamepad2 size={40} className="text-gray-900" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900">Trading Games</h1>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                Practice your trading skills in our simulated environment. Coming soon.
            </p>
        </div>
    </div>
  );
}
