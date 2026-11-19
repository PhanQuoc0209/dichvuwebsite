'use client';

import React from 'react';
import Link from 'next/link';
import ScrollReveal from '@/components/ScrollReveal';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#08041a] text-slate-300 pt-16 sm:pt-20 pb-12 select-none overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* TOP ROW: 3 MAIN COLUMNS (EXACT MATCH TO ẢNH 10 - MRWEB FOOTER) */}
        <ScrollReveal direction="up" distance={30}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16 pb-12 border-b border-white/10">
            
            {/* Column 1: Company Name & Headquarters */}
            <div className="space-y-3">
              <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                Công Ty TNHH Hệ Thống Thông Tin pvq.web
              </h3>
              <div className="space-y-1 text-xs sm:text-sm text-slate-400">
                <span className="block text-slate-500 font-medium">Trụ sở</span>
                <p className="text-slate-300 font-normal leading-relaxed">
                  108 Trần Đình Xu, Cầu Ông Lãnh, Hồ Chí Minh
                </p>
              </div>
            </div>

            {/* Column 2: Trò Chuyện Với Chúng Tôi */}
            <div className="space-y-3">
              <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                Trò Chuyện Với Chúng Tôi
              </h3>
              <div className="space-y-1.5 text-xs sm:text-sm">
                <a
                  href="mailto:hello@pvqweb.vn"
                  className="text-slate-300 hover:text-white transition-colors block font-medium"
                >
                  hello@pvqweb.vn
                </a>
                <p className="text-slate-300 font-semibold tracking-wide">
                  0397.475.887 &nbsp;•&nbsp; 0397.475.887
                </p>
              </div>
            </div>

            {/* Column 3: Kết Nối Với Chúng Tôi (2 sub-columns) */}
            <div className="space-y-3">
              <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                Kết Nối Với Chúng Tôi
              </h3>
              <div className="grid grid-cols-2 gap-4 text-xs sm:text-sm">
                <ul className="space-y-2 list-none p-0 m-0">
                  <li>
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noreferrer"
                      className="text-slate-300 hover:text-white transition-colors"
                    >
                      Facebook
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noreferrer"
                      className="text-slate-300 hover:text-white transition-colors"
                    >
                      Instagram
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://m.me/0397475887"
                      target="_blank"
                      rel="noreferrer"
                      className="text-slate-300 hover:text-white transition-colors"
                    >
                      Messenger
                    </a>
                  </li>
                </ul>

                <ul className="space-y-2 list-none p-0 m-0">
                  <li>
                    <a
                      href="https://zalo.me/0397475887"
                      target="_blank"
                      rel="noreferrer"
                      className="text-slate-300 hover:text-white transition-colors"
                    >
                      Zalo
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://youtube.com"
                      target="_blank"
                      rel="noreferrer"
                      className="text-slate-300 hover:text-white transition-colors"
                    >
                      YouTube
                    </a>
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </ScrollReveal>

        {/* ========================================================
            MIDDLE ROW: GIGANTIC SOLID WHITE TYPOGRAPHY (EXACT MATCH TO ẢNH 10)
            ======================================================== */}
        <ScrollReveal direction="up" distance={35} delay={100}>
          <div className="py-6 sm:py-8 overflow-hidden select-none">
            <h1 className="text-[19vw] sm:text-[17vw] font-black text-white leading-none tracking-tight font-sans block text-center sm:text-left transition-transform hover:scale-[1.01] duration-500">
              pvq.web
            </h1>
          </div>
        </ScrollReveal>

        {/* ========================================================
            BOTTOM ROW: COPYRIGHT, LEGAL LINKS & MEMBER BADGE
            ======================================================== */}
        <ScrollReveal direction="up" distance={20} delay={150}>
          <div className="pt-6 sm:pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400 border-t border-white/5">
            <p>© 2026 pvq.web All Rights Reserved By PVQ.</p>
            
            <div className="flex items-center gap-6 sm:gap-8">
              <Link href="/" className="hover:text-white transition-colors">
                Chính Sách Bảo Mật
              </Link>
              <Link href="/" className="hover:text-white transition-colors">
                Điều Khoản Dịch Vụ
              </Link>
            </div>

            <div className="flex items-center gap-2 text-slate-400">
              <span>Thành viên của</span>
              <span className="font-bold text-white tracking-wider flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#84cc16]" />
                PVQ GROUP
              </span>
            </div>
          </div>
        </ScrollReveal>

      </div>
    </footer>
  );
}
