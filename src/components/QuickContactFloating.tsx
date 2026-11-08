'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { Phone, MessageCircle, DollarSign, Sparkles } from 'lucide-react';

export default function QuickContactFloating() {
  const { openConsultation, currency, toggleCurrency } = useApp();

  return (
    <div className="fixed bottom-6 left-6 z-40 flex flex-col gap-2.5">
      {/* Currency Switcher Pill */}
      <button
        onClick={toggleCurrency}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-surface border border-[var(--line-strong)] text-xs font-mono text-white shadow-xl hover:scale-105 transition-all group"
        title="Chuyển đổi hiển thị VNĐ hoặc USD"
      >
        <span className="w-2 h-2 rounded-full bg-[var(--accent-mint)]" />
        <span className="font-semibold">{currency === 'VND' ? 'VNĐ (đ)' : 'USD ($)'}</span>
        <span className="text-[10px] text-[var(--ink-3)] group-hover:text-white">⇄ Đổi</span>
      </button>

      {/* Quick Consultation Trigger */}
      <button
        onClick={openConsultation}
        className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-gradient-to-r from-[var(--peri)] to-[#9b8cff] text-white text-xs font-semibold shadow-2xl shadow-[var(--peri)]/50 hover:scale-105 transition-all"
      >
        <Sparkles className="w-3.5 h-3.5 text-[var(--accent-mint)] animate-spin" />
        <span className="hidden sm:inline">Nhận Tư Vấn Miễn Phí</span>
        <span className="sm:hidden">Tư Vấn</span>
      </button>

      {/* Zalo Quick Chat Button */}
      <a
        href="https://zalo.me"
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#0068ff] text-white text-xs font-semibold shadow-xl shadow-blue-500/30 hover:scale-105 transition-all"
        title="Chat Zalo hỗ trợ kỹ thuật và báo giá 24/7"
      >
        <MessageCircle className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Chat Zalo 24/7</span>
      </a>

      {/* Hotline Call Button */}
      <a
        href="tel:0968888888"
        className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#10b981] text-white text-xs font-semibold shadow-xl shadow-emerald-500/30 hover:scale-105 transition-all"
        title="Gọi hotline tư vấn trực tiếp"
      >
        <Phone className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">0968.xxx.xxx</span>
      </a>
    </div>
  );
}
