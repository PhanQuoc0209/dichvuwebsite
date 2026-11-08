'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { Sparkles, Check } from 'lucide-react';

export default function Toast() {
  const { toastMessage } = useApp();

  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-5 duration-300 max-w-md">
      <div className="px-4 py-3 rounded-xl glass-surface border border-[var(--line-strong)] shadow-2xl flex items-center gap-3 text-xs text-white">
        <div className="w-6 h-6 rounded-full bg-[var(--peri)]/20 border border-[var(--peri)]/40 flex items-center justify-center text-[var(--accent-mint)] shrink-0">
          <Check className="w-3.5 h-3.5" />
        </div>
        <span className="leading-snug">{toastMessage}</span>
      </div>
    </div>
  );
}
