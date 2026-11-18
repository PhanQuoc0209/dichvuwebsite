'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { 
  Phone, Mail, MessageCircle, ChevronRight, X, Sparkles, Shield
} from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const { currentUser, switchRole, currency, setCurrency, openConsultation } = useApp();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50);
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ease-out bg-white/95 backdrop-blur-md border-b border-slate-200/80 ${
          mounted ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
        } ${scrolled ? 'shadow-md py-3' : 'py-3.5 sm:py-4'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
          {/* 1. LEFT: PVQ.WEB LOGO (MATCHING IMAGE 4 WITH PVQ.WEB NAME) */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus:outline-none"
          >
            {/* Geometric Ribbon W / P Icon */}
            <div className="w-9 h-9 rounded-xl bg-slate-900 flex items-center justify-center p-1.5 shadow-md shadow-slate-900/10 group-hover:scale-105 transition-transform">
              <svg
                className="w-5 h-5 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 8l4 8 4-8 4 8 4-8" />
              </svg>
            </div>
            <div className="flex items-baseline tracking-tight">
              <span className="text-xl sm:text-2xl font-black text-slate-900 font-sans tracking-tight">pvq</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#84cc16] mx-0.5 inline-block" />
              <span className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight font-sans">web</span>
            </div>
          </Link>

          {/* 2. CENTER: HOTLINE & TALK TO US (MATCHING IMAGE 4) */}
          <div className="hidden md:flex items-center gap-8 lg:gap-12">
            {/* Hotline */}
            <div className="flex flex-col text-left">
              <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                Hotline
              </span>
              <a
                href="tel:0981427229"
                className="text-sm font-bold text-slate-900 hover:text-lime-600 transition-colors tracking-wide flex items-center gap-1.5"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>0981.427.229</span>
              </a>
            </div>

            {/* Talk to us */}
            <div className="flex flex-col text-left">
              <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                Talk to us
              </span>
              <a
                href="mailto:hello@pvqweb.vn"
                className="text-sm font-bold text-slate-900 hover:text-lime-600 transition-colors tracking-wide"
              >
                hello@pvqweb.vn
              </a>
            </div>
          </div>

          {/* 3. RIGHT: HAMBURGER BUTTON (2 BLACK BARS MATCHING IMAGE 4) */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => openConsultation()}
              className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-lg bg-[#84cc16] hover:bg-[#94e016] text-slate-950 font-bold text-xs transition-all shadow-sm active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5 text-slate-950" />
              <span>Tư Vấn Miễn Phí</span>
            </button>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
              className="flex flex-col justify-center items-center w-11 h-11 p-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200/80 transition-all group focus:outline-none"
            >
              <span
                className={`w-6 h-0.5 bg-slate-900 rounded-full transition-all duration-300 ${
                  menuOpen ? 'rotate-45 translate-y-[3.5px]' : 'mb-1'
                }`}
              />
              <span
                className={`w-6 h-0.5 bg-slate-900 rounded-full transition-all duration-300 ${
                  menuOpen ? '-rotate-45 -translate-y-[3.5px]' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* FULLSCREEN / SIDE DRAWER MENU (WHEN HAMBURGER IS CLICKED) */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-md h-full bg-white border-l border-slate-200 p-6 sm:p-8 flex flex-col justify-between shadow-2xl overflow-y-auto animate-in slide-in-from-right duration-300">
            {/* Drawer Header */}
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                <div className="flex items-baseline">
                  <span className="text-2xl font-black text-slate-900">pvq</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#84cc16] mx-0.5 inline-block" />
                  <span className="text-2xl font-extrabold text-slate-900">web</span>
                </div>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 transition-colors"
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
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-100 text-slate-800 hover:text-slate-950 text-base font-semibold transition-all group"
                  >
                    <span>{item.label}</span>
                    <div className="flex items-center gap-2">
                      {item.badge && (
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-lime-100 text-lime-800 font-bold border border-lime-300">
                          {item.badge}
                        </span>
                      )}
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-slate-900 group-hover:translate-x-1 transition-all" />
                    </div>
                  </Link>
                ))}
              </nav>
            </div>

            {/* Drawer Bottom Controls & Contact */}
            <div className="pt-6 border-t border-slate-100 space-y-4">
              {/* Currency Switcher */}
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">Tiền tệ hiển thị:</span>
                <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
                  <button
                    onClick={() => setCurrency('VND')}
                    className={`px-3 py-1 rounded text-xs font-bold transition-all ${
                      currency === 'VND' ? 'bg-[#84cc16] text-slate-950 shadow-sm' : 'text-slate-600'
                    }`}
                  >
                    VNĐ (₫)
                  </button>
                  <button
                    onClick={() => setCurrency('USD')}
                    className={`px-3 py-1 rounded text-xs font-bold transition-all ${
                      currency === 'USD' ? 'bg-[#84cc16] text-slate-950 shadow-sm' : 'text-slate-600'
                    }`}
                  >
                    USD ($)
                  </button>
                </div>
              </div>

              {/* Direct Contacts */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2.5 text-xs">
                <a
                  href="tel:0981427229"
                  className="flex items-center gap-3 text-slate-800 hover:text-lime-700 transition-colors"
                >
                  <Phone className="w-4 h-4 text-lime-600" />
                  <span className="font-bold">Hotline: 0981.427.229</span>
                </a>
                <a
                  href="mailto:hello@pvqweb.vn"
                  className="flex items-center gap-3 text-slate-800 hover:text-lime-700 transition-colors"
                >
                  <Mail className="w-4 h-4 text-lime-600" />
                  <span>Email: hello@pvqweb.vn</span>
                </a>
                <a
                  href="https://zalo.me/0981427229"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-slate-800 hover:text-lime-700 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-lime-600" />
                  <span>Chat Zalo tư vấn 24/7</span>
                </a>
              </div>

              {/* Role Toggle for testing */}
              <button
                onClick={() => {
                  switchRole(currentUser.role === 'admin' ? 'customer' : 'admin');
                }}
                className="w-full py-2 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs flex items-center justify-center gap-2 transition-colors"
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
