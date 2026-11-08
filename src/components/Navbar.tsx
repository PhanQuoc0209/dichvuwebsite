'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { ChevronDown, Shield, User, Menu, X, ArrowUpRight, Sparkles, Phone } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const { currentUser, switchRole, openConsultation } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Mẫu Website', href: '/explore' },
    { name: 'Bảng Giá', href: '/pricing' },
    { name: 'Dịch Vụ', href: '/services' },
    { name: 'Thiết Kế Riêng', href: '/custom-design' },
    { name: 'Về Chúng Tôi', href: '/about' },
    { name: 'Liên Hệ', href: '/contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-2.5' : 'py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`flex items-center justify-between px-4 sm:px-6 py-2.5 rounded-2xl transition-all duration-300 ${
              scrolled ? 'glass-nav-scrolled shadow-2xl' : 'glass-nav shadow-lg'
            }`}
          >
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <span className="logo-orb group-hover:scale-105 transition-transform" />
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="text-xl font-semibold tracking-tight text-[var(--ink)]">
                    THWEBSHOP
                  </span>
                  <span className="text-[9px] font-mono text-[var(--accent-mint)] font-semibold tracking-wider uppercase px-1.5 py-0.5 rounded bg-[var(--accent-mint)]/10 border border-[var(--accent-mint)]/20">
                    Studio®
                  </span>
                </div>
                <span className="text-[10px] text-[var(--ink-3)] font-mono hidden sm:inline">
                  Thiết Kế Website & Kho Giao Diện Chuẩn SEO
                </span>
              </div>
            </Link>

            {/* Center Desktop Navigation Pill */}
            <nav className="hidden lg:flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[rgba(120,124,220,0.12)] border border-[rgba(200,200,255,0.15)] backdrop-blur-md">
              {navLinks.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                      isActive
                        ? 'text-white bg-white/10 shadow-sm font-semibold'
                        : 'text-[var(--ink-2)] hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            {/* Right Action Group */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              {/* Role Switcher Pill */}
              <div className="relative">
                <button
                  onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono bg-white/5 border border-[var(--line)] text-[var(--ink-2)] hover:text-white hover:bg-white/10 transition-colors"
                  title="Chuyển đổi vai trò Khách hàng / Quản trị viên"
                >
                  {currentUser.role === 'admin' ? (
                    <Shield className="w-3.5 h-3.5 text-[var(--accent-mint)]" />
                  ) : (
                    <User className="w-3.5 h-3.5 text-[var(--peri-2)]" />
                  )}
                  <span className="hidden md:inline">
                    {currentUser.role === 'admin' ? 'Admin: Elena' : 'Khách: Minh Anh'}
                  </span>
                  <ChevronDown className="w-3 h-3 text-[var(--ink-3)]" />
                </button>

                {roleDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 p-2 rounded-xl glass-card border border-[var(--line-strong)] shadow-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    <div className="text-[10px] font-mono text-[var(--ink-3)] uppercase px-2 py-1">
                      Mô phỏng vai trò
                    </div>
                    <button
                      onClick={() => {
                        switchRole('customer');
                        setRoleDropdownOpen(false);
                      }}
                      className={`w-full flex items-center justify-between p-2 rounded-lg text-xs text-left transition-colors ${
                        currentUser.role === 'customer'
                          ? 'bg-[var(--peri)]/20 text-white font-medium border border-[var(--peri)]/30'
                          : 'text-[var(--ink-2)] hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <User className="w-3.5 h-3.5 text-[var(--peri-2)]" />
                        <div>
                          <div>Khách hàng (Minh Anh)</div>
                          <div className="text-[10px] text-[var(--ink-3)]">Xem website & đơn hàng</div>
                        </div>
                      </div>
                      {currentUser.role === 'customer' && <span className="text-[var(--accent-mint)] text-xs">●</span>}
                    </button>

                    <button
                      onClick={() => {
                        switchRole('admin');
                        setRoleDropdownOpen(false);
                      }}
                      className={`w-full flex items-center justify-between p-2 rounded-lg text-xs text-left mt-1 transition-colors ${
                        currentUser.role === 'admin'
                          ? 'bg-[var(--peri)]/20 text-white font-medium border border-[var(--peri)]/30'
                          : 'text-[var(--ink-2)] hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Shield className="w-3.5 h-3.5 text-[var(--accent-mint)]" />
                        <div>
                          <div>Admin Studio (Elena)</div>
                          <div className="text-[10px] text-[var(--ink-3)]">Quản lý kho mẫu & dự án</div>
                        </div>
                      </div>
                      {currentUser.role === 'admin' && <span className="text-[var(--accent-mint)] text-xs">●</span>}
                    </button>
                  </div>
                )}
              </div>

              {/* Portal link */}
              {currentUser.role === 'admin' ? (
                <Link
                  href="/admin"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[var(--accent-mint)] bg-[rgba(80,220,160,0.12)] border border-[rgba(80,220,160,0.25)] hover:bg-[rgba(80,220,160,0.2)] transition-colors"
                >
                  <Shield className="w-3.5 h-3.5" />
                  Bàn Quản Trị
                </Link>
              ) : (
                <Link
                  href="/dashboard"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[var(--ink-2)] hover:text-white bg-white/5 border border-[var(--line)] hover:bg-white/10 transition-colors"
                >
                  <User className="w-3.5 h-3.5 text-[var(--peri-2)]" />
                  Bàn Làm Việc
                </Link>
              )}

              {/* Nhận tư vấn nhanh */}
              <button
                onClick={openConsultation}
                className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg text-xs font-semibold bg-[var(--peri)] hover:bg-[var(--peri-2)] text-white shadow-md shadow-[var(--peri)]/30 transition-all hover:scale-[1.02]"
              >
                <Sparkles className="w-3.5 h-3.5 text-[var(--accent-mint)]" />
                <span>Nhận Tư Vấn</span>
              </button>

              {/* Mobile Hamburger Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg text-[var(--ink-2)] hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-4 top-20 p-5 rounded-2xl glass-surface border border-[var(--line-strong)] shadow-2xl backdrop-blur-2xl z-50 animate-in fade-in duration-200">
            <nav className="flex flex-col gap-2">
              {navLinks.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    pathname === item.href
                      ? 'bg-[var(--peri)]/20 text-white border border-[var(--peri)]/30'
                      : 'text-[var(--ink-2)] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.name}
                </Link>
              ))}

              <div className="h-px bg-[var(--line)] my-2" />

              <div className="flex flex-col gap-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openConsultation();
                  }}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[var(--peri)] text-white text-xs font-semibold shadow-lg"
                >
                  <Sparkles className="w-4 h-4 text-[var(--accent-mint)]" />
                  <span>Nhận Tư Vấn Miễn Phí (Tặng Tên Miền)</span>
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
