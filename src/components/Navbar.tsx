'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { 
  Phone, Mail, MessageCircle, Globe, Shield, 
  User, Sparkles, ChevronRight, X, ArrowUpRight 
} from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const { currentUser, switchRole, currency, setCurrency, openConsultation } = useApp();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    // Entrance slide down animation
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
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-out ${
          mounted ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
        } ${
          scrolled
            ? 'bg-[#0b0622]/90 backdrop-blur-xl border-b border-white/10 shadow-2xl shadow-purple-950/30 py-3.5'
            : 'bg-[#08041a]/95 backdrop-blur-md border-b border-white/5 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
          {/* 1. LEFT: MR.WEB LOGO */}
          <Link
            href="/explore"
            className="flex items-center gap-3 group focus:outline-none"
          >
            {/* Geometric ribbon W icon matching mrweb */}
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 via-indigo-600 to-emerald-400 p-[1.5px] shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#0d0728] rounded-[10px] flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 8l4 8 4-8 4 8 4-8" />
                </svg>
              </div>
            </div>
            <div className="flex items-baseline tracking-tight">
              <span className="text-xl sm:text-2xl font-black text-white font-sans">mr</span>
              <span className="w-1.5 h-1.5 rounded-full bg-lime-400 mx-0.5 inline-block" />
              <span className="text-xl sm:text-2xl font-extrabold text-white tracking-tight font-sans">web</span>
            </div>
          </Link>

          {/* 2. CENTER: HOTLINE & TALK TO US (MATCHING MRWEB VIDEO) */}
          <div className="hidden md:flex items-center gap-8 lg:gap-12">
            {/* Hotline */}
            <div className="flex flex-col text-left">
              <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
                Hotline
              </span>
              <a
                href="tel:0981427229"
                className="text-sm font-bold text-white hover:text-lime-400 transition-colors tracking-wide flex items-center gap-1.5"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>0981.427.229</span>
              </a>
            </div>

            {/* Talk to us */}
            <div className="flex flex-col text-left">
              <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
                Talk to us
              </span>
              <a
                href="mailto:hello@mrweb.vn"
                className="text-sm font-bold text-white hover:text-lime-400 transition-colors tracking-wide"
              >
                hello@mrweb.vn
              </a>
            </div>
          </div>

          {/* 3. RIGHT: HAMBURGER MENU BUTTON (2 HORIZONTAL BARS AS IN VIDEO) */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => openConsultation()}
              className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-xl bg-lime-500 hover:bg-lime-400 text-slate-950 font-bold text-xs transition-all shadow-md shadow-lime-500/20 active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5 text-slate-950" />
              <span>Tư Vấn Miễn Phí</span>
            </button>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
              className="flex flex-col justify-center items-center w-11 h-11 p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all group focus:outline-none"
            >
              <span
                className={`w-6 h-0.5 bg-white rounded-full transition-all duration-300 ${
                  menuOpen ? 'rotate-45 translate-y-[3.5px]' : 'mb-1'
                }`}
              />
              <span
                className={`w-6 h-0.5 bg-white rounded-full transition-all duration-300 ${
                  menuOpen ? '-rotate-45 -translate-y-[3.5px]' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* FULLSCREEN / SIDE DRAWER MENU (WHEN HAMBURGER IS CLICKED) */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
          <div className="w-full max-w-md h-full bg-[#0c0728] border-l border-white/15 p-6 sm:p-8 flex flex-col justify-between shadow-2xl overflow-y-auto animate-in slide-in-from-right duration-300">
            {/* Drawer Header */}
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <div className="flex items-baseline">
                  <span className="text-2xl font-black text-white">mr</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-lime-400 mx-0.5 inline-block" />
                  <span className="text-2xl font-extrabold text-white">web</span>
                </div>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="py-6 space-y-2">
                {[
                  { label: 'Kho Mẫu Website', href: '/explore', badge: 'Hot' },
                  { label: 'Mẫu 3D Runway Interactive', href: '/explore?status=3d', badge: '3D Live' },
                  { label: 'Trang Chủ', href: '/' },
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
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 text-slate-200 hover:text-white text-base font-medium transition-all group"
                  >
                    <span>{item.label}</span>
                    <div className="flex items-center gap-2">
                      {item.badge && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-lime-500/20 text-lime-400 border border-lime-500/30">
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
            <div className="pt-6 border-t border-white/10 space-y-5">
              {/* Currency & Role Switchers */}
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Tiền tệ hiển thị:</span>
                <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10">
                  <button
                    onClick={() => setCurrency('VND')}
                    className={`px-2.5 py-1 rounded text-xs font-bold transition-all ${
                      currency === 'VND' ? 'bg-lime-400 text-slate-950' : 'text-slate-300'
                    }`}
                  >
                    VNĐ (₫)
                  </button>
                  <button
                    onClick={() => setCurrency('USD')}
                    className={`px-2.5 py-1 rounded text-xs font-bold transition-all ${
                      currency === 'USD' ? 'bg-lime-400 text-slate-950' : 'text-slate-300'
                    }`}
                  >
                    USD ($)
                  </button>
                </div>
              </div>

              {/* Direct Contacts */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2.5 text-xs">
                <a
                  href="tel:0981427229"
                  className="flex items-center gap-3 text-slate-200 hover:text-lime-400 transition-colors"
                >
                  <Phone className="w-4 h-4 text-lime-400" />
                  <span className="font-bold">Hotline: 0981.427.229</span>
                </a>
                <a
                  href="mailto:hello@mrweb.vn"
                  className="flex items-center gap-3 text-slate-200 hover:text-lime-400 transition-colors"
                >
                  <Mail className="w-4 h-4 text-lime-400" />
                  <span>Email: hello@mrweb.vn</span>
                </a>
                <a
                  href="https://zalo.me/0981427229"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-slate-200 hover:text-lime-400 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-lime-400" />
                  <span>Chat Zalo tư vấn 24/7</span>
                </a>
              </div>

              {/* Role Toggle for testing */}
              <button
                onClick={() => {
                  switchRole(currentUser.role === 'admin' ? 'customer' : 'admin');
                }}
                className="w-full py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-slate-200 text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Chế độ: {currentUser.role === 'admin' ? 'Quản trị viên (Admin)' : 'Khách hàng'} (Bấm để đổi)</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
