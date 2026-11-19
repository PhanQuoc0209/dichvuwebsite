'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { 
  ChevronDown, ChevronRight, X, Phone, Mail, MessageCircle, Shield, FileText, Sun, Moon, Fish
} from 'lucide-react';
import PvqLogo from '@/components/PvqLogo';

export default function Navbar() {
  const { currentUser, switchRole, currency, setCurrency, openConsultation, theme, toggleTheme, showKoi, toggleKoi } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [hiddenNavbar, setHiddenNavbar] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const currentY = window.scrollY;
          
          // 1. Scrolled background styling threshold
          setScrolled(currentY > 30);

          // 2. Smart auto-hide on scroll down, show on scroll up
          // "khi lướt xuống thì thanh nvarbar sẽ bị hiệu ứng dồn lên mà mất đi"
          if (currentY > 70 && currentY > lastScrollY.current) {
            // Scrolling DOWN -> Navbar compresses upwards and disappears
            setHiddenNavbar(true);
          } else if (currentY < lastScrollY.current || currentY <= 30) {
            // Scrolling UP or at top -> Navbar slides back down
            setHiddenNavbar(false);
          }

          lastScrollY.current = Math.max(0, currentY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* 
        HEADER NAVBAR: EXACT MATCH TO ẢNH 2 (MR.WEB NAVIGATION LAYOUT)
        WITH SCROLL-DOWN AUTO COMPRESS-UP DISAPPEAR EFFECT
      */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-350 ease-out ${
          hiddenNavbar
            ? '-translate-y-full opacity-0 pointer-events-none'
            : 'translate-y-0 opacity-100 pointer-events-auto'
        } ${
          scrolled
            ? 'bg-[#08080a]/95 border-b border-white/10 shadow-2xl shadow-black/80 backdrop-blur-xl py-3'
            : 'bg-[#08080a]/85 border-b border-white/5 backdrop-blur-md py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          
          {/* 1. LEFT: PVQ.WEB LOGO */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus:outline-none shrink-0"
            title="pvq.web — Trang chủ"
          >
            <PvqLogo className="w-8 h-8 sm:w-9 sm:h-9" textSize="text-xl sm:text-2xl" />
          </Link>

          {/* 2. CENTER: NAV LINKS (EXACT MATCH TO ẢNH 2) */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium text-slate-300">
            {/* Giới Thiệu */}
            <Link
              href="/about"
              className="hover:text-white transition-colors"
            >
              Giới Thiệu
            </Link>

            {/* Mẫu Website [Hot] - Active Pill Style */}
            <Link
              href="/"
              className="px-3.5 py-1.5 rounded-full bg-[#141418] border border-white/10 text-white font-semibold flex items-center gap-2 hover:border-lime-500/40 hover:bg-[#1a1a20] transition-all shadow-sm"
            >
              <span>Mẫu Website</span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-[#84cc16] text-slate-950 uppercase tracking-wider leading-none">
                Hot
              </span>
            </Link>

            {/* Thiết Kế Website Dropdown */}
            <Link
              href="/custom-design"
              className="flex items-center gap-1 hover:text-white transition-colors group"
            >
              <span>Thiết Kế Website</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-transform group-hover:translate-y-0.5" />
            </Link>

            {/* Dịch Vụ Dropdown */}
            <Link
              href="/services"
              className="flex items-center gap-1 hover:text-white transition-colors group"
            >
              <span>Dịch Vụ</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-transform group-hover:translate-y-0.5" />
            </Link>

            {/* Dự Án */}
            <Link
              href="/explore"
              className="hover:text-white transition-colors"
            >
              Dự Án
            </Link>

            {/* Blog */}
            <Link
              href="/"
              className="hover:text-white transition-colors"
            >
              Blog
            </Link>

            {/* Liên Hệ */}
            <Link
              href="/contact"
              className="hover:text-white transition-colors"
            >
              Liên Hệ
            </Link>
          </nav>

          {/* 3. RIGHT: THEME TOGGLE, KOI TOGGLE, "HỒ SƠ NĂNG LỰC" BUTTON + MOBILE HAMBURGER */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Fish Animation Toggle Button */}
            <button
              onClick={toggleKoi}
              title={showKoi ? 'Tắt hiệu ứng sinh vật nước (Tối ưu độ mượt 100%)' : 'Bật hiệu ứng sinh vật nước'}
              aria-label="Toggle koi animation"
              className={`flex items-center gap-1.5 px-2.5 py-2 rounded-xl border transition-all active:scale-95 text-xs font-semibold backdrop-blur-md cursor-pointer ${
                showKoi
                  ? 'border-lime-500/40 bg-lime-500/10 text-lime-400 hover:bg-lime-500/20'
                  : 'border-white/10 bg-white/5 hover:bg-white/10 text-slate-400'
              }`}
            >
              <Fish className={`w-4 h-4 ${showKoi ? 'text-lime-400' : 'text-slate-500'}`} />
              <span className="hidden xl:inline text-xs">{showKoi ? 'Cá: Bật' : 'Cá: Tắt'}</span>
            </button>

            {/* Light / Dark Mode Toggle Button */}
            <button
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Chuyển sang Chế độ Sáng (Nền Trắng)' : 'Chuyển sang Chế độ Tối (Nền Đen)'}
              aria-label="Toggle theme mode"
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-slate-200 transition-all active:scale-95 text-xs font-semibold backdrop-blur-md cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span className="hidden md:inline text-xs">Sáng</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-indigo-500" />
                  <span className="hidden md:inline text-xs">Tối</span>
                </>
              )}
            </button>

            {/* Hồ sơ năng lực button */}
            <button
              onClick={() => openConsultation()}
              className="hidden sm:flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-950 font-bold text-xs sm:text-sm transition-all shadow-md active:scale-95"
            >
              <FileText className="w-4 h-4 text-slate-900" />
              <span>Hồ sơ năng lực</span>
            </button>

            {/* 2-bar hamburger button for mobile / tablet */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
              className="flex flex-col justify-center items-center w-10 h-10 p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all group focus:outline-none lg:hidden"
            >
              <span
                className={`w-5 h-0.5 bg-white rounded-full transition-all duration-300 ${
                  menuOpen ? 'rotate-45 translate-y-[3px]' : 'mb-1'
                }`}
              />
              <span
                className={`w-5 h-0.5 bg-white rounded-full transition-all duration-300 ${
                  menuOpen ? '-rotate-45 -translate-y-[3px]' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* FULLSCREEN / SIDE DRAWER MENU (MOBILE & TABLET) */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
          <div className="w-full max-w-md h-full bg-[#0d0d10] border-l border-white/10 p-6 sm:p-8 flex flex-col justify-between shadow-2xl overflow-y-auto animate-in slide-in-from-right duration-300">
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
                  { label: 'Giới Thiệu', href: '/about' },
                  { label: 'Kho Mẫu Website', href: '/', badge: 'Hot' },
                  { label: 'Thiết Kế Website', href: '/custom-design' },
                  { label: 'Dịch Vụ & Bảng Giá', href: '/services' },
                  { label: 'Dự Án Đã Triển Khai', href: '/explore' },
                  { label: 'Blog & Tin Tức', href: '/' },
                  { label: 'Liên Hệ & Hỗ Trợ', href: '/contact' },
                  { label: 'Cổng Khách Hàng', href: '/dashboard' },
                ].map((item) => (
                  <Link
                    key={item.href + item.label}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 text-slate-200 hover:text-white text-base font-semibold transition-all group"
                  >
                    <span>{item.label}</span>
                    <div className="flex items-center gap-2">
                      {item.badge && (
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-[#84cc16] text-slate-950 font-extrabold shadow-sm">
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
              {/* Hồ sơ năng lực button on mobile */}
              <button
                onClick={() => {
                  setMenuOpen(false);
                  openConsultation();
                }}
                className="w-full py-3 rounded-xl bg-white hover:bg-slate-100 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-lg active:scale-95"
              >
                <FileText className="w-4 h-4 text-slate-900" />
                <span>Hồ sơ năng lực</span>
              </button>

              {/* Theme Switcher in Mobile Drawer */}
              <div className="flex items-center justify-between text-xs pt-2">
                <span className="text-slate-400 font-medium">Giao diện:</span>
                <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10">
                  <button
                    onClick={() => {
                      if (theme !== 'dark') toggleTheme();
                    }}
                    className={`flex items-center gap-1 px-3 py-1 rounded text-xs font-bold transition-all ${
                      theme === 'dark' ? 'bg-[#84cc16] text-slate-950 shadow-sm' : 'text-slate-300'
                    }`}
                  >
                    <Moon className="w-3.5 h-3.5" />
                    <span>Tối</span>
                  </button>
                  <button
                    onClick={() => {
                      if (theme !== 'light') toggleTheme();
                    }}
                    className={`flex items-center gap-1 px-3 py-1 rounded text-xs font-bold transition-all ${
                      theme === 'light' ? 'bg-[#84cc16] text-slate-950 shadow-sm' : 'text-slate-300'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5" />
                    <span>Sáng</span>
                  </button>
                </div>
              </div>

              {/* Fish Animation Toggle in Mobile Drawer */}
              <div className="flex items-center justify-between text-xs pt-1">
                <span className="text-slate-400 font-medium">Hiệu ứng cá:</span>
                <button
                  onClick={toggleKoi}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-bold transition-all border ${
                    showKoi
                      ? 'bg-[#84cc16] text-slate-950 border-[#84cc16] shadow-sm'
                      : 'bg-white/5 text-slate-400 border-white/10'
                  }`}
                >
                  <Fish className="w-3.5 h-3.5" />
                  <span>{showKoi ? 'Đang Bật' : 'Đang Tắt'}</span>
                </button>
              </div>

              {/* Currency Switcher */}
              <div className="flex items-center justify-between text-xs pt-1">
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
