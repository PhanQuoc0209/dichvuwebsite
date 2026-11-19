'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';

export default function Footer() {
  const { openConsultation } = useApp();
  const stackRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // High-performance scroll tracking for the stacked curtain reveal (Ảnh 2 over Ảnh 1)
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (!stackRef.current) return;
          const rect = stackRef.current.getBoundingClientRect();
          const windowHeight = window.innerHeight;

          // The stack has a total height (e.g. 180vh).
          // Progress goes from 0 (when top of stack reaches top of viewport)
          // to 1 (when bottom of stack reaches bottom of viewport).
          const totalScrollDistance = rect.height - windowHeight;
          if (totalScrollDistance > 0) {
            const currentOffset = -rect.top;
            const progress = Math.max(0, Math.min(1, currentOffset / totalScrollDistance));
            setScrollProgress(progress);
          } else {
            setScrollProgress(0);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      ref={stackRef}
      className="relative w-full h-[180vh] sm:h-[190vh] bg-black text-white select-none"
    >
      {/* 
        STICKY VIEWPORT CONTAINER:
        Pinned during the 180vh scroll, allowing Ảnh 2 to lift up and disappear,
        smoothly revealing Ảnh 1 underneath!
      */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-end bg-black">
        
        {/* ========================================================
            LAYER 1 (UNDERNEATH): ẢNH 1 — THE OFFICIAL MRWEB FOOTER
            - Giant "Cùng Thảo Luận Về Dự Án Của Bạn →" Banner
            - 3 Information Columns (Company, Talk to us, Connect)
            - Massive Solid White "pvq.web" Typography
            - Copyright & Policy Bottom Bar
            ======================================================== */}
        <footer
          className="absolute inset-0 w-full h-full z-10 flex flex-col justify-between p-6 sm:p-10 lg:p-14 bg-black overflow-y-auto transition-all duration-300"
          style={{
            opacity: Math.min(1, scrollProgress * 2.2 + 0.1),
            transform: `scale(${0.96 + scrollProgress * 0.04})`,
            pointerEvents: scrollProgress > 0.4 ? 'auto' : 'none',
          }}
        >
          <div className="max-w-7xl mx-auto w-full space-y-8 my-auto">
            
            {/* 1. TOP BANNER: "CÙNG THẢO LUẬN VỀ DỰ ÁN CỦA BẠN →" (EXACT MATCH TO ẢNH 1) */}
            <div className="pt-2 sm:pt-4 pb-6 sm:pb-8 border-b border-white/10">
              <button
                onClick={() => openConsultation()}
                className="w-full text-left group flex items-center justify-between gap-4 py-2 hover:opacity-95 transition-all cursor-pointer focus:outline-none"
              >
                <span className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white group-hover:text-lime-300 transition-colors tracking-tight font-sans">
                  Cùng Thảo Luận Về Dự Án Của Bạn
                </span>
                <div className="w-11 h-11 sm:w-16 sm:h-16 rounded-full bg-[#84cc16] text-slate-950 flex items-center justify-center font-bold text-xl sm:text-3xl shrink-0 group-hover:scale-110 group-hover:rotate-[-45deg] transition-all shadow-xl shadow-lime-500/25">
                  →
                </div>
              </button>
            </div>

            {/* 2. 3 INFORMATION COLUMNS (EXACT MATCH TO ẢNH 1) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 pb-6 border-b border-white/10 text-xs sm:text-sm">
              
              {/* Column 1: Company & HQ */}
              <div className="space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
                  Công Ty TNHH Hệ Thống Thông Tin pvq.web
                </h3>
                <div className="space-y-1 text-slate-400">
                  <span className="block text-slate-500 font-medium text-xs">Trụ sở</span>
                  <p className="text-slate-300 leading-relaxed">
                    108 Trần Đình Xu, Cầu Ông Lãnh, Hồ Chí Minh
                  </p>
                </div>
              </div>

              {/* Column 2: Talk to Us */}
              <div className="space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
                  Trò Chuyện Với Chúng Tôi
                </h3>
                <div className="space-y-1.5">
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

              {/* Column 3: Connect With Us */}
              <div className="space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
                  Kết Nối Với Chúng Tôi
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <ul className="space-y-1.5 list-none p-0 m-0">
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

                  <ul className="space-y-1.5 list-none p-0 m-0">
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

            {/* 3. MASSIVE SOLID WHITE "pvq.web" TYPOGRAPHY (EXACT MATCH TO ẢNH 10) */}
            <div className="py-2 overflow-hidden select-none">
              <h1 className="text-[17vw] sm:text-[15.5vw] font-black text-white leading-none tracking-tight font-sans block text-center sm:text-left">
                pvq.web
              </h1>
            </div>

            {/* 4. COPYRIGHT, LEGAL & BADGE BOTTOM ROW */}
            <div className="pt-4 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-400 border-t border-white/10">
              <p>© 2026 pvq.web All Rights Reserved By PVQ.</p>
              
              <div className="flex items-center gap-6">
                <Link href="/" className="hover:text-white transition-colors">
                  Chính Sách Bảo Mật
                </Link>
                <Link href="/" className="hover:text-white transition-colors">
                  Điều Khoản Dịch Vụ
                </Link>
              </div>

              <div className="flex items-center gap-2 text-slate-400">
                <span>Thành viên của</span>
                <span className="font-bold text-white tracking-wider flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#84cc16]" />
                  PVQ GROUP
                </span>
              </div>
            </div>

          </div>
        </footer>

        {/* ========================================================
            LAYER 2 (ON TOP): ẢNH 2 — CTA "CHƯA TÌM THẤY MẪU ƯNG Ý?"
            - Has the EXACT SAME DIMENSIONS as Layer 1 (h-full w-full)
            - Sits directly over Layer 1 (nó đè lên nhau)
            - As user scrolls, it lifts up and disappears (-translate-y-full),
              smoothly revealing Layer 1 underneath!
            - Sleek black & white palette with neon lime accent
            ======================================================== */}
        <section
          className="absolute inset-0 w-full h-full z-20 flex flex-col justify-center p-6 sm:p-12 lg:p-16 bg-[#07070a] border-t border-white/10 shadow-2xl transition-all duration-300 ease-out"
          style={{
            transform: `translate3d(0, -${scrollProgress * 115}%, 0)`,
            opacity: Math.max(0, 1 - scrollProgress * 1.6),
            pointerEvents: scrollProgress > 0.45 ? 'none' : 'auto',
          }}
        >
          {/* Subtle ambient green glow on the right side */}
          <div 
            className="absolute right-0 top-0 bottom-0 w-1/2 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at 85% 50%, rgba(132, 204, 22, 0.12) 0%, rgba(132, 204, 22, 0.02) 50%, transparent 70%)'
            }}
          />

          <div className="max-w-4xl mx-auto w-full space-y-6 relative z-10 text-left my-auto">
            {/* Tag: Green square + Thiết Kế Riêng */}
            <div className="flex items-center gap-2.5">
              <span className="w-3.5 h-3.5 rounded bg-[#84cc16] inline-block shadow-sm shadow-lime-500/50" />
              <span className="text-sm font-bold text-white tracking-wide">Thiết Kế Riêng</span>
            </div>

            {/* Heading: Chưa Tìm Thấy Mẫu Ưng Ý? */}
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
              Chưa Tìm Thấy Mẫu <span className="text-[#84cc16]">Ưng Ý?</span>
            </h2>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              pvq.web thiết kế giao diện độc quyền theo đúng nhận diện thương hiệu và mục tiêu kinh doanh của bạn.
            </p>

            {/* Buttons Row Matching Ảnh 2 */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={() => openConsultation()}
                className="px-6 py-3.5 sm:px-8 sm:py-4 rounded-xl bg-[#1e1b2e] hover:bg-[#28243d] text-white font-bold text-xs sm:text-sm flex items-center gap-4 transition-all border border-white/15 shadow-xl active:scale-95 group cursor-pointer"
              >
                <span>Cùng Thảo Luận Về Dự Án Của Bạn</span>
                <span className="w-6 h-6 rounded-lg bg-[#84cc16] text-slate-950 flex items-center justify-center font-bold text-sm group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </button>

              <a
                href="tel:0397475887"
                className="px-5 py-3.5 text-slate-400 hover:text-white font-semibold text-xs sm:text-sm transition-colors"
              >
                Gọi 0397475887
              </a>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
