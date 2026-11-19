'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { 
  Phone, Mail, MessageCircle, ChevronRight, X, Sparkles, Shield
} from 'lucide-react';
import PvqLogo from '@/components/PvqLogo';

export default function Navbar() {
  const { currentUser, switchRole, currency, setCurrency, openConsultation } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolledRef = useRef(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const isOver = window.scrollY > 40;
          if (isOver !== scrolledRef.current) {
            scrolledRef.current = isOver;
            setScrolled(isOver);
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
    <>
      {/* 
        TOP FIXED NAVBAR: 
        Always visible at z-50, solid dark translucent background, 
        ensuring content never shows awkwardly through and never glitches on fast scroll.
      */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
          scrolled
            ? 'bg-[#08041a]/98 border-b border-white/15 shadow-2xl shadow-black/60 py-2.5 sm:py-3'
            : 'bg-[#08041a]/90 border-b border-white/10 py-3 sm:py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 sm:gap-6">
          {/* 1. LEFT: PVQ.WEB LOGO + SCROLL REVEAL "MẪU WEBSITE" */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-3 group focus:outline-none"
              title="pvq.web — Trang chủ"
            >
              <PvqLogo className="w-9 h-9" textSize="text-xl sm:text-2xl" />
            </Link>

            {/* Title Morph (Appears smoothly when scrolling down) */}
            <div
              className={`hidden sm:flex items-center gap-2.5 transition-all duration-300 ${
                scrolled
                  ? 'opacity-100 translate-x-0 pointer-events-auto'
                  : 'opacity-0 -translate-x-3 pointer-events-none'
              }`}
            >
              <span className="h-4 w-[1px] bg-white/20" />
              <span className="text-sm font-bold text-white tracking-tight flex items-center gap-1.5">
                <span>Mẫu Website</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#84cc16] animate-pulse" />
              </span>
            </div>
          </div>

          {/* 2. CENTER: HOTLINE & TALK TO US */}
          <div className="hidden md:flex items-center gap-8 lg:gap-12">
            {/* Hotline 0397475887 */}
            <div className="flex flex-col text-left">
              <span className="text-[10px] sm:text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Hotline
              </span>
              <a
                href="tel:0397475887"
                className="text-xs sm:text-sm font-bold text-white hover:text-lime-400 transition-colors tracking-wide flex items-center gap-1.5"
              >
                <span className="w-2 h-2 rounded-full bg-[#84cc16] animate-pulse" />
                <span>0397.475.887</span>
              </a>
            </div>

            {/* Talk to us */}
            <div className="flex flex-col text-left">
              <span className="text-[10px] sm:text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Talk to us
              </span>
              <a
                href="mailto:hello@pvqweb.vn"
                className="text-xs sm:text-sm font-bold text-white hover:text-lime-400 transition-colors tracking-wide"
              >
                hello@pvqweb.vn
              </a>
            </div>
          </div>

          {/* 3. RIGHT: FREE CONSULTATION BUTTON + HAMBURGER */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              onClick={() => openConsultation()}
              className="hidden lg:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#84cc16] hover:bg-[#94e016] text-slate-950 font-bold text-xs transition-all shadow-md shadow-lime-500/25 active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5 text-slate-950" />
              <span>Tư Vấn Miễn Phí</span>
            </button>

            {/* 2-bar hamburger button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
              className="flex flex-col justify-center items-center w-10 h-10 sm:w-11 sm:h-11 p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all group focus:outline-none"
            >
              <span
                className={`w-5 sm:w-6 h-0.5 bg-white rounded-full transition-all duration-300 ${
                  menuOpen ? 'rotate-45 translate-y-[3px]' : 'mb-1'
                }`}
              />
              <span
                className={`w-5 sm:w-6 h-0.5 bg-white rounded-full transition-all duration-300 ${
                  menuOpen ? '-rotate-45 -translate-y-[3px]' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* FULLSCREEN / SIDE DRAWER MENU */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
          <div className="w-full max-w-md h-full bg-[#0c0728] border-l border-white/15 p-6 sm:p-8 flex flex-col justify-between shadow-2xl overflow-y-auto animate-in slide-in-from-right duration-300">
            {/* Drawer Header */}
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <PvqLogo className="w-9 h-9" textSize="text-2xl" />
                <button
                  onClick={() => setMenuOpen(false)}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="py-6 space-y-1.5">
                {[
                  { label: 'Kho Mẫu Website', href: '/', badge: '95+ Mẫu' },
                  { label: 'Mẫu 3D Runway Live', href: '/?status=3d', badge: '3D Live' },
                  { label: 'Bảng Giá Trọn Gói', href: '/pricing' },
                  { label: 'Dịch Vụ Thiết Kế Riêng', href: '/services' },
                  { label: 'Về Chúng Tôi', href: '/about' },
                  { label: 'Liên Hệ & Hỗ Trợ', href: '/contact' },
                  { label: 'Dashboard Khách Hàng', href: '/dashboard' },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 text-slate-200 hover:text-white text-base font-semibold transition-all group"
                  >
                    <span>{item.label}</span>
                    <div className="flex items-center gap-2">
                      {item.badge && (
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-lime-500/20 text-lime-400 font-bold border border-lime-500/30">
                          {item.badge}
                        </span>
                      )}
                      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
                    </div>
                  </Link>
                ))}
              </nav>
            </div>

            {/* Drawer Bottom Controls & Contact */}
            <div className="pt-6 border-t border-white/10 space-y-4">
              {/* Currency Switcher */}
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">Tiền tệ hiển thị:</span>
                <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10">
                  <button
                    onClick={() => setCurrency('VND')}
                    className={`px-3 py-1 rounded text-xs font-bold transition-all ${
                      currency === 'VND' ? 'bg-[#84cc16] text-slate-950 shadow-sm' : 'text-slate-300'
                    }`}
                  >
                    VNĐ (₫)
                  </button>
                  <button
                    onClick={() => setCurrency('USD')}
                    className={`px-3 py-1 rounded text-xs font-bold transition-all ${
                      currency === 'USD' ? 'bg-[#84cc16] text-slate-950 shadow-sm' : 'text-slate-300'
                    }`}
                  >
                    USD ($)
                  </button>
                </div>
              </div>

              {/* Direct Contacts */}
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2.5 text-xs">
                <a
                  href="tel:0397475887"
                  className="flex items-center gap-3 text-slate-200 hover:text-lime-400 transition-colors"
                >
                  <Phone className="w-4 h-4 text-lime-400" />
                  <span className="font-bold">Hotline: 0397.475.887</span>
                </a>
                <a
                  href="mailto:hello@pvqweb.vn"
                  className="flex items-center gap-3 text-slate-200 hover:text-lime-400 transition-colors"
                >
                  <Mail className="w-4 h-4 text-lime-400" />
                  <span>Email: hello@pvqweb.vn</span>
                </a>
                <a
                  href="https://zalo.me/0397475887"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-slate-200 hover:text-lime-400 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-lime-400" />
                  <span>Chat Zalo tư vấn 24/7 (0397475887)</span>
                </a>
              </div>

              {/* Role Toggle for testing */}
              <button
                onClick={() => {
                  switchRole(currentUser.role === 'admin' ? 'customer' : 'admin');
                }}
                className="w-full py-2 px-3 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Chế độ: {currentUser.role === 'admin' ? 'Quản trị viên (Admin)' : 'Khách hàng'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
