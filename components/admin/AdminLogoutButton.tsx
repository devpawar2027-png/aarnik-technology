'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';

export default function AdminLogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
      window.location.href = '/admin/login';
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <button
      onClick={handleLogout}
      className="w-full flex items-center justify-between px-3 py-2 text-xs font-bold text-red-400 hover:text-red-300 hover:bg-red-950/40 transition-colors rounded-xl cursor-pointer"
      title="Sign Out"
    >
      <div className="flex items-center space-x-2">
        <LogOut className="w-4 h-4 text-red-500" />
        <span>Sign Out</span>
      </div>
      <span className="text-[10px] text-slate-500">Exit</span>
    </button>
  );
}

