'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { 
  ChevronDown, Shield, User, Menu, X, Sparkles, 
  Phone, Gift, Search, ArrowUpRight, Compass, 
  Layers, ShoppingBag, CheckCircle2 
} from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const { currentUser, switchRole, openConsultation, currency, setCurrency } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navCategories = [
    { name: 'Doanh nghiệp & Công ty', href: '/explore?cat=Business', count: '5+' },
    { name: 'Thời trang & Bán hàng', href: '/explore?cat=E-commerce', count: '14+' },
    { name: 'Bất động sản & Xây dựng', href: '/explore?cat=Real+Estate', count: '8+' },
    { name: 'Mỹ phẩm & Làm đẹp', href: '/explore?cat=Beauty', count: '13+' },
    { name: 'Thực phẩm & Nhà hàng', href: '/explore?cat=Restaurant', count: '10+' },
    { name: 'Nội thất & Trang trí', href: '/explore?cat=Interior', count: '6+' },
    { name: 'Công nghệ & Web App', href: '/explore?cat=Landing+Page', count: '8+' },
    { name: 'Mẫu 3D Live Interactive', href: '/explore?status=3d', count: '6+' },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-300">
        {/* 1. TOP ANNOUNCEMENT TICKER (MR WEB & NECTARLINE STYLE) */}
        <div className="bg-[#090520]/95 border-b border-[rgba(255,255,255,0.08)] backdrop-blur-md text-[11px] font-mono text-[var(--ink-2)] py-1.5 px-4 sm:px-8">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            {/* Left: Hotline & Status */}
            <div className="flex items-center gap-3 sm:gap-5">
              <a
                href="tel:0981427229"
                className="flex items-center gap-1.5 text-white hover:text-[var(--accent-mint)] transition-colors font-medium"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <Phone className="w-3 h-3 text-[var(--accent-mint)]" />
                <span>Hotline: 0981.427.229</span>
              </a>

              <span className="hidden md:inline text-[var(--line)]">|</span>

              <div className="hidden md:flex items-center gap-1.5 text-[var(--accent-mint)]">
                <Gift className="w-3 h-3" />
                <span>Tất cả mẫu đều tặng Tên miền .com + Hosting SSD 1 năm</span>
              </div>
            </div>

            {/* Right: Currency, Role, Quick Link */}
            <div className="flex items-center gap-4">
              <a
                href="https://zalo.me/0981427229"
                target="_blank"
                rel="noreferrer"
                className="hidden lg:inline-flex items-center gap-1 text-[var(--ink-2)] hover:text-white transition-colors"
              >
                <span>Chat Zalo 24/7</span>
              </a>

              <div className="flex items-center gap-1 bg-white/5 px-2 py-0.5 rounded border border-white/10">
                <button
                  onClick={() => setCurrency('VND')}
                  className={`px-1.5 py-0.5 rounded text-[10px] ${
                    currency === 'VND' ? 'bg-[var(--peri)] text-white font-bold' : 'text-[var(--ink-3)]'
                  }`}
                >
                  VNĐ
                </button>
                <button
                  onClick={() => setCurrency('USD')}
                  className={`px-1.5 py-0.5 rounded text-[10px] ${
                    currency === 'USD' ? 'bg-[var(--peri)] text-white font-bold' : 'text-[var(--ink-3)]'
                  }`}
                >
                  USD
                </button>
              </div>

              {/* Role switch toggle */}
              <div className="relative">
                <button
                  onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                  className="flex items-center gap-1 text-[11px] text-[var(--ink-2)] hover:text-white px-2 py-0.5 rounded bg-white/5 border border-white/10"
                >
                  {currentUser.role === 'admin' ? (
                    <Shield className="w-3 h-3 text-[var(--accent-mint)]" />
                  ) : (
                    <User className="w-3 h-3 text-[var(--peri-2)]" />
                  )}
                  <span className="hidden sm:inline">
                    {currentUser.role === 'admin' ? 'Admin' : 'Khách hàng'}
                  </span>
                  <ChevronDown className="w-2.5 h-2.5" />
                </button>

                {roleDropdownOpen && (
                  <div className="absolute right-0 mt-1.5 w-52 p-2 rounded-xl glass-card border border-[var(--line-strong)] shadow-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    <div className="text-[10px] font-mono text-[var(--ink-3)] uppercase px-2 py-1">
                      Chuyển đổi vai trò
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
                          <div>Khách hàng</div>
                          <div className="text-[10px] text-[var(--ink-3)]">Xem mẫu & đặt mua</div>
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
                          <div>Quản trị viên</div>
                          <div className="text-[10px] text-[var(--ink-3)]">Quản lý kho mẫu & đơn</div>
                        </div>
                      </div>
                      {currentUser.role === 'admin' && <span className="text-[var(--accent-mint)] text-xs">●</span>}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 2. MAIN NAVBAR */}
        <div className={`transition-all duration-300 ${scrolled ? 'py-2' : 'py-3'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className={`flex items-center justify-between px-4 sm:px-6 py-2.5 rounded-2xl transition-all duration-300 ${
                scrolled
                  ? 'glass-nav-scrolled shadow-2xl border border-white/15'
                  : 'glass-nav shadow-lg border border-white/10'
              }`}
            >
              {/* Logo (Mr Web & Nectarline) */}
              <Link href="/" className="flex items-center gap-3 group">
                <span className="logo-orb group-hover:scale-105 transition-transform" />
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xl font-bold tracking-tight text-white group-hover:text-[var(--peri-2)] transition-colors">
                      MR WEB
                    </span>
                    <span className="text-[9px] font-mono text-[var(--accent-mint)] font-bold tracking-wider uppercase px-1.5 py-0.5 rounded bg-[var(--accent-mint)]/10 border border-[var(--accent-mint)]/20">
                      Studio®
                    </span>
                  </div>
                  <span className="text-[10px] text-[var(--ink-3)] font-mono hidden sm:inline">
                    Kho Mẫu Website &amp; Thiết Kế Chuẩn SEO
                  </span>
                </div>
              </Link>

              {/* Desktop Nav Links */}
              <nav className="hidden lg:flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[rgba(120,124,220,0.1)] border border-[rgba(200,200,255,0.12)] backdrop-blur-md">
                <Link
                  href="/"
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    pathname === '/'
                      ? 'text-white bg-white/15 shadow-sm font-semibold'
                      : 'text-[var(--ink-2)] hover:text-white hover:bg-white/5'
                  }`}
                >
                  Trang Chủ
                </Link>

                {/* Mẫu Website Dropdown Trigger */}
                <div
                  className="relative"
                  onMouseEnter={() => setCategoryDropdownOpen(true)}
                  onMouseLeave={() => setCategoryDropdownOpen(false)}
                >
                  <Link
                    href="/explore"
                    className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      pathname.startsWith('/explore')
                        ? 'text-white bg-white/15 shadow-sm font-semibold'
                        : 'text-[var(--ink-2)] hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span>Mẫu Website</span>
                    <span className="px-1.5 py-0.2 rounded-full text-[9px] bg-red-500/80 text-white font-mono">
                      95+
                    </span>
                    <ChevronDown className="w-3 h-3 text-[var(--ink-3)]" />
                  </Link>

                  {/* Mega Dropdown Menu for Categories */}
                  {categoryDropdownOpen && (
                    <div className="absolute top-full left-0 pt-2 w-72 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                      <div className="p-3 rounded-2xl glass-card border border-[var(--line-strong)] shadow-2xl backdrop-blur-2xl space-y-1">
                        <div className="px-2 py-1 text-[10px] font-mono text-[var(--accent-mint)] uppercase flex items-center justify-between">
                          <span>Danh Mục Nổi Bật</span>
                          <Link href="/explore" className="hover:underline text-[var(--peri-2)]">
                            Tất cả &rarr;
                          </Link>
                        </div>
                        {navCategories.map((cat) => (
                          <Link
                            key={cat.name}
                            href={cat.href}
                            className="flex items-center justify-between p-2 rounded-lg text-xs text-[var(--ink-2)] hover:text-white hover:bg-white/10 transition-colors"
                          >
                            <span>{cat.name}</span>
                            <span className="text-[10px] font-mono text-[var(--accent-mint)] bg-white/5 px-1.5 py-0.5 rounded">
                              {cat.count}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <Link
                  href="/services"
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    pathname === '/services'
                      ? 'text-white bg-white/15 shadow-sm font-semibold'
                      : 'text-[var(--ink-2)] hover:text-white hover:bg-white/5'
                  }`}
                >
                  Dịch Vụ
                </Link>

                <Link
                  href="/pricing"
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    pathname === '/pricing'
                      ? 'text-white bg-white/15 shadow-sm font-semibold'
                      : 'text-[var(--ink-2)] hover:text-white hover:bg-white/5'
                  }`}
                >
                  Bảng Giá
                </Link>

                <Link
                  href="/custom-design"
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    pathname === '/custom-design'
                      ? 'text-white bg-white/15 shadow-sm font-semibold'
                      : 'text-[var(--ink-2)] hover:text-white hover:bg-white/5'
                  }`}
                >
                  Thiết Kế Riêng
                </Link>

                <Link
                  href="/about"
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    pathname === '/about'
                      ? 'text-white bg-white/15 shadow-sm font-semibold'
                      : 'text-[var(--ink-2)] hover:text-white hover:bg-white/5'
                  }`}
                >
                  Quy Trình &amp; Về Chúng Tôi
                </Link>

                <Link
                  href="/contact"
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    pathname === '/contact'
                      ? 'text-white bg-white/15 shadow-sm font-semibold'
                      : 'text-[var(--ink-2)] hover:text-white hover:bg-white/5'
                  }`}
                >
                  Liên Hệ
                </Link>
              </nav>

              {/* Right Action Buttons */}
              <div className="flex items-center gap-2 sm:gap-3">
                {/* Hotline call button */}
                <a
                  href="tel:0981427229"
                  className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-white hover:bg-white/10 hover:border-emerald-500/50 transition-all"
                  title="Gọi ngay tư vấn miễn phí"
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="font-semibold">0981.427.229</span>
                </a>

                {/* Consultation button */}
                <button
                  onClick={openConsultation}
                  className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl text-xs font-semibold bg-[var(--peri)] hover:bg-[var(--peri-2)] text-white shadow-lg shadow-[var(--peri)]/30 transition-all hover:scale-[1.02]"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[var(--accent-mint)]" />
                  <span>Tư Vấn Miễn Phí</span>
                </button>

                {/* Mobile Menu Toggle Button */}
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="lg:hidden p-2 rounded-xl text-[var(--ink-2)] hover:text-white hover:bg-white/10 transition-colors"
                  aria-label="Toggle menu"
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-4 top-24 p-5 rounded-3xl glass-surface border border-[var(--line-strong)] shadow-2xl backdrop-blur-2xl z-50 animate-in fade-in duration-200">
            <nav className="flex flex-col gap-2">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-white hover:bg-white/5"
              >
                Trang Chủ
              </Link>

              <Link
                href="/explore"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium bg-[var(--peri)]/20 text-white border border-[var(--peri)]/30"
              >
                <span>Kho Mẫu Website (95+ Mẫu)</span>
                <span className="text-xs text-[var(--accent-mint)] font-mono">Xem ngay &rarr;</span>
              </Link>

              <div className="pl-4 py-1 flex flex-col gap-1 border-l-2 border-white/10 my-1">
                {navCategories.slice(0, 5).map((cat) => (
                  <Link
                    key={cat.name}
                    href={cat.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-xs text-[var(--ink-2)] hover:text-white py-1 flex items-center justify-between pr-2"
                  >
                    <span>{cat.name}</span>
                    <span className="text-[10px] font-mono text-[var(--accent-mint)]">{cat.count}</span>
                  </Link>
                ))}
              </div>

              <Link
                href="/services"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 rounded-xl text-sm font-medium text-white hover:bg-white/5"
              >
                Dịch Vụ
              </Link>

              <Link
                href="/pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 rounded-xl text-sm font-medium text-white hover:bg-white/5"
              >
                Bảng Giá Trọn Gói
              </Link>

              <Link
                href="/custom-design"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 rounded-xl text-sm font-medium text-white hover:bg-white/5"
              >
                Thiết Kế Theo Yêu Cầu
              </Link>

              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 rounded-xl text-sm font-medium text-white hover:bg-white/5"
              >
                Liên Hệ &amp; Tư Vấn
              </Link>

              <div className="h-px bg-white/10 my-2" />

              <a
                href="tel:0981427229"
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/10 text-white text-xs font-semibold"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>Gọi Hotline: 0981.427.229</span>
              </a>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openConsultation();
                }}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[var(--peri)] text-white text-xs font-semibold shadow-lg shadow-[var(--peri)]/40"
              >
                <Sparkles className="w-4 h-4 text-[var(--accent-mint)]" />
                <span>Nhận Tư Vấn Miễn Phí (Tặng Tên Miền)</span>
              </button>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
