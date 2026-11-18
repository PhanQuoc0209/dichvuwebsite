'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Phone, Mail, MessageCircle, Send } from 'lucide-react';

export default function QuickContactFloating() {
  const { openConsultation } = useApp();
  const [lang, setLang] = useState<'VN' | 'EN'>('VN');

  return (
    <aside
      aria-label="Kênh liên hệ nhanh"
      className="fixed right-3 sm:right-5 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-2.5"
    >
      {/* 1. Language switcher flag */}
      <button
        onClick={() => setLang(lang === 'VN' ? 'EN' : 'VN')}
        title={lang === 'VN' ? 'Đổi sang Tiếng Anh' : 'Switch to Vietnamese'}
        className="w-10 h-10 rounded-xl bg-white shadow-lg border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-800 hover:scale-110 active:scale-95 transition-transform overflow-hidden"
      >
        {lang === 'VN' ? (
          <span className="text-base" role="img" aria-label="Vietnam Flag">🇻🇳</span>
        ) : (
          <span className="text-base" role="img" aria-label="UK Flag">🇬🇧</span>
        )}
      </button>

      {/* 2. Zalo icon button (lime/emerald green square as in video) */}
      <a
        href="https://zalo.me/0981427229"
        target="_blank"
        rel="noreferrer"
        title="Chat Zalo 24/7 với pvq.web"
        className="w-10 h-10 rounded-xl bg-[#0068ff] hover:bg-[#0055d4] text-white flex items-center justify-center shadow-lg shadow-blue-500/25 hover:scale-110 active:scale-95 transition-transform"
      >
        <span className="font-extrabold text-[11px] tracking-tighter">Zalo</span>
      </a>

      {/* 3. Messenger icon button (lime green circle/squircle) */}
      <a
        href="https://m.me"
        target="_blank"
        rel="noreferrer"
        title="Nhắn tin Messenger pvq.web"
        className="w-10 h-10 rounded-xl bg-[#00b2ff] hover:bg-[#009ee0] text-white flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-transform"
      >
        <Send className="w-5 h-5" />
      </a>

      {/* 4. Phone Hotline call button (green circle as in video) */}
      <a
        href="tel:0981427229"
        title="Gọi Hotline tư vấn pvq.web: 0981.427.229"
        className="w-10 h-10 rounded-xl bg-[#84cc16] hover:bg-[#9fe825] text-slate-950 flex items-center justify-center shadow-lg shadow-lime-500/30 hover:scale-110 active:scale-95 transition-transform"
      >
        <Phone className="w-5 h-5 fill-current" />
      </a>

      {/* 5. Mail button (dark square as in video) */}
      <a
        href="mailto:hello@pvqweb.vn"
        title="Gửi email cho pvq.web: hello@pvqweb.vn"
        className="w-10 h-10 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/20 text-white flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-transform"
      >
        <Mail className="w-5 h-5" />
      </a>
    </aside>
  );
}
