"use client";

import React from 'react';
import { LayoutDashboard, LogOut, ShieldCheck, BarChart2, Repeat, BookOpen, Gamepad2, LogIn, ChevronDown, Globe } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const Header: React.FC = () => {
  const { currentUser, handleLogout } = useApp();
  const pathname = usePathname();
  const router = useRouter();

  const NavItem = ({ href, icon: Icon, label }: { href: string, icon: any, label: string }) => {
    const isActive = pathname === href;
    return (
      <Link 
        href={href}
        className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
          isActive 
          ? 'bg-black text-white' 
          : 'text-gray-600 hover:bg-gray-100'
        }`}
      >
        <Icon size={18} />
        <span className="text-sm font-semibold">{label}</span>
      </Link>
    );
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-nav border-b border-gray-100 px-6 h-20 bg-white/80 backdrop-blur-md">
      <div className="max-w-[1400px] mx-auto h-full flex items-center justify-between">
        <div className="flex items-center space-x-12">
          <Link 
            href={currentUser ? (currentUser.role === 'admin' ? '/admin' : '/dashboard') : '/'}
            className="flex flex-col cursor-pointer"
          >
            <span className="text-xl font-bold tracking-tight text-gray-900">DvarahXCoins</span>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Blockchain Exchange</span>
          </Link>

          <nav className="hidden lg:flex items-center space-x-2">
            <NavItem href="/market" icon={BarChart2} label="Markets" />
            <NavItem href="/exchange" icon={Repeat} label="Compare" />
            <NavItem href="/invest" icon={BookOpen} label="Learn" />
            <NavItem href="/game" icon={Gamepad2} label="Game" />
          </nav>
        </div>

        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-2 px-3 py-1.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
            <Globe size={16} />
            <span>US | USD $</span>
            <ChevronDown size={14} />
          </button>

          {!currentUser ? (
            <Link 
              href="/auth/login"
              className="flex items-center space-x-2 px-6 py-2.5 bg-[#1a1a1a] text-white text-sm font-bold rounded-lg hover:bg-black transition-all"
            >
              <LogIn size={18} />
              <span>Login / Sign Up</span>
            </Link>
          ) : (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-gray-50 p-1 rounded-xl border border-gray-100">
                {currentUser.role === 'admin' && (
                   <Link 
                    href="/admin"
                    className={`p-2 rounded-lg transition-colors ${pathname === '/admin' ? 'bg-blue-500 text-white' : 'text-gray-500 hover:bg-white'}`}
                    title="Admin Panel"
                  >
                    <ShieldCheck size={20} />
                  </Link>
                )}
                <Link 
                  href="/dashboard"
                  className={`p-2 rounded-lg transition-colors ${pathname === '/dashboard' ? 'bg-black text-white' : 'text-gray-500 hover:bg-white'}`}
                  title="Dashboard"
                >
                  <LayoutDashboard size={20} />
                </Link>
                <button 
                  onClick={() => {
                    handleLogout();
                    router.push('/');
                  }}
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-white rounded-lg transition-colors"
                  title="Logout"
                >
                  <LogOut size={20} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
