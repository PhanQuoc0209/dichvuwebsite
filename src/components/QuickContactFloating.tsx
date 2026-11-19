'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Phone, Mail, MessageCircle, Send, Sparkles } from 'lucide-react';

export default function QuickContactFloating() {
  const { openConsultation, currency, setCurrency } = useApp();
  const [lang, setLang] = useState<'VN' | 'EN'>('VN');

  return (
    <>
      {/* 1. BOTTOM-LEFT FLOATING PILL STACK */}
      <div className="fixed bottom-5 left-4 sm:left-6 z-40 flex flex-col items-start gap-2 select-none">
        {/* Currency Switcher Pill */}
        <button
          onClick={() => setCurrency(currency === 'VND' ? 'USD' : 'VND')}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#120a2e]/90 hover:bg-[#1a0e40] text-slate-300 hover:text-white text-xs font-mono border border-white/15 backdrop-blur-md shadow-lg transition-all active:scale-95"
          title="Chuyển đổi tiền tệ VNĐ / USD"
        >
          <span className="w-2 h-2 rounded-full bg-[#84cc16] animate-pulse" />
          <span className="font-bold">{currency === 'VND' ? 'VNĐ (₫)' : 'USD ($)'}</span>
          <span className="text-[10px] text-slate-400">⇄ Đổi</span>
        </button>

        {/* Free Consultation Pill */}
        <button
          onClick={() => openConsultation()}
          className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold shadow-xl shadow-indigo-600/30 border border-white/20 backdrop-blur-md transition-all hover:scale-105 active:scale-95"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>Nhận Tư Vấn Miễn Phí</span>
        </button>

        {/* Zalo Chat Pill - Updated to 0397475887 */}
        <a
          href="https://zalo.me/0397475887"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0068ff] hover:bg-[#0057d6] text-white text-xs font-bold shadow-lg shadow-blue-500/30 border border-white/20 backdrop-blur-md transition-all hover:scale-105 active:scale-95"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>Chat Zalo 24/7</span>
        </a>

        {/* Hotline Call Pill - Updated to 0397475887 */}
        <a
          href="tel:0397475887"
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#10b981] hover:bg-[#059669] text-white text-xs font-bold shadow-lg shadow-emerald-500/30 border border-white/20 backdrop-blur-md transition-all hover:scale-105 active:scale-95"
        >
          <Phone className="w-3.5 h-3.5 fill-current" />
          <span>0397.475.887</span>
        </a>
      </div>

      {/* 2. RIGHT-EDGE FLOATING ACTION STACK */}
      <aside
        aria-label="Kênh liên hệ nhanh"
        className="fixed right-3 sm:right-5 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-2.5"
      >
        {/* Language switcher flag */}
        <button
          onClick={() => setLang(lang === 'VN' ? 'EN' : 'VN')}
          title={lang === 'VN' ? 'Đổi sang Tiếng Anh' : 'Switch to Vietnamese'}
          className="w-10 h-10 rounded-xl bg-[#140b38]/90 shadow-xl border border-white/20 flex items-center justify-center text-xs font-bold text-white hover:scale-110 active:scale-95 transition-transform overflow-hidden backdrop-blur-md"
        >
          {lang === 'VN' ? (
            <span className="text-base" role="img" aria-label="Vietnam Flag">🇻🇳</span>
          ) : (
            <span className="text-base" role="img" aria-label="UK Flag">🇬🇧</span>
          )}
        </button>

        {/* Zalo icon button - Updated to 0397475887 */}
        <a
          href="https://zalo.me/0397475887"
          target="_blank"
          rel="noreferrer"
          title="Chat Zalo 24/7 với pvq.web: 0397475887"
          className="w-10 h-10 rounded-xl bg-[#0068ff] hover:bg-[#0055d4] text-white flex items-center justify-center shadow-lg shadow-blue-500/25 hover:scale-110 active:scale-95 transition-transform"
        >
          <span className="font-extrabold text-[11px] tracking-tighter">Zalo</span>
        </a>

        {/* Telegram icon button */}
        <a
          href="https://t.me"
          target="_blank"
          rel="noreferrer"
          title="Nhắn tin Telegram pvq.web"
          className="w-10 h-10 rounded-xl bg-[#0088cc] hover:bg-[#0077b5] text-white flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-transform"
        >
          <Send className="w-5 h-5" />
        </a>

        {/* Phone Hotline call button - Updated to 0397475887 */}
        <a
          href="tel:0397475887"
          title="Gọi Hotline tư vấn pvq.web: 0397.475.887"
          className="w-10 h-10 rounded-xl bg-[#10b981] hover:bg-[#059669] text-white flex items-center justify-center shadow-lg shadow-emerald-500/30 hover:scale-110 active:scale-95 transition-transform"
        >
          <Phone className="w-5 h-5 fill-current" />
        </a>

        {/* Email button */}
        <a
          href="mailto:hello@pvqweb.vn"
          title="Gửi email cho pvq.web: hello@pvqweb.vn"
          className="w-10 h-10 rounded-xl bg-[#8b5cf6] hover:bg-[#7c3aed] text-white flex items-center justify-center shadow-lg shadow-purple-500/30 hover:scale-110 active:scale-95 transition-transform"
        >
          <Mail className="w-5 h-5" />
        </a>
      </aside>
    </>
  );
}
