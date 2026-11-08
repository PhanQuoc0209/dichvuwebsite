'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-[var(--line)] bg-[#0a0524]/90 backdrop-blur-xl pt-20 pb-12 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[radial-gradient(ellipse_at_center,rgba(111,120,255,0.08)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 pb-16 border-b border-[var(--line)]">
          {/* Brand Column */}
          <div className="lg:col-span-2 flex flex-col justify-between">
            <div>
              <Link href="/" className="flex items-center gap-3 group">
                <span className="logo-orb group-hover:scale-105 transition-transform" />
                <div className="flex flex-col">
                  <span className="text-2xl font-semibold tracking-tight text-[var(--ink)]">
                    THWEBSHOP
                  </span>
                  <span className="text-[10px] font-mono text-[var(--accent-mint)] font-semibold tracking-wider">
                    Studio® · Thiết Kế Website Chuẩn SEO
                  </span>
                </div>
              </Link>
              <p className="mt-4 text-xs sm:text-sm text-[var(--ink-2)] leading-relaxed max-w-sm">
                Đồng hành chuyển đổi số cùng doanh nghiệp. Chuyên cung cấp dịch vụ thiết kế website chuyên nghiệp, website bán hàng, landing page và phần mềm theo yêu cầu.
              </p>
            </div>

            <div className="mt-6 space-y-2 text-xs font-mono text-[var(--ink-3)]">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[var(--accent-mint)]" />
                <span className="text-white">Hotline: 0968.xxx.xxx</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[var(--peri-2)]" />
                <span>Email: hotro@thwebshop.com</span>
              </div>
              <div className="flex items-center gap-2 pt-2">
                <span className="live-dot" />
                <span className="text-[11px] text-[var(--accent-mint)]">Hệ thống máy chủ hoạt động 99.98% SLA</span>
              </div>
            </div>
          </div>

          {/* Links Column 1: Kho Giao Diện */}
          <div>
            <h4 className="text-xs font-mono text-[var(--ink-3)] uppercase tracking-wider mb-4">
              Mẫu Website
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link href="/explore?cat=E-commerce" className="text-[var(--ink-2)] hover:text-white transition-colors">
                  Fashion Store (750k)
                </Link>
              </li>
              <li>
                <Link href="/explore?cat=Business" className="text-[var(--ink-2)] hover:text-white transition-colors">
                  Interior Living (800k)
                </Link>
              </li>
              <li>
                <Link href="/explore?cat=Restaurant" className="text-[var(--ink-2)] hover:text-white transition-colors">
                  Restaurant Premium (1.2tr)
                </Link>
              </li>
              <li>
                <Link href="/explore?cat=Real Estate" className="text-[var(--ink-2)] hover:text-white transition-colors">
                  Real Estate Pro (1.2tr)
                </Link>
              </li>
              <li>
                <Link href="/explore?cat=Beauty" className="text-[var(--ink-2)] hover:text-white transition-colors">
                  Beauty & Skincare (750k)
                </Link>
              </li>
            </ul>
          </div>

          {/* Links Column 2: Giải Pháp */}
          <div>
            <h4 className="text-xs font-mono text-[var(--ink-3)] uppercase tracking-wider mb-4">
              Giải Pháp Trọn Gói
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link href="/pricing" className="text-[var(--ink-2)] hover:text-white transition-colors">
                  Landing Page (1.8tr)
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-[var(--ink-2)] hover:text-white transition-colors">
                  Web Doanh Nghiệp (3.5tr)
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-[var(--ink-2)] hover:text-white transition-colors">
                  Web Bán Hàng E-com (5.5tr)
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-[var(--ink-2)] hover:text-white transition-colors">
                  Web App & POS (Từ 8tr)
                </Link>
              </li>
              <li>
                <Link href="/custom-design" className="text-[var(--ink-2)] hover:text-white transition-colors">
                  Lập Trình Theo Yêu Cầu
                </Link>
              </li>
            </ul>
          </div>

          {/* Links Column 3: Dự Án Tiêu Biểu */}
          <div>
            <h4 className="text-xs font-mono text-[var(--ink-3)] uppercase tracking-wider mb-4">
              Dự Án Đã Làm
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link href="/services" className="text-[var(--ink-2)] hover:text-white transition-colors">
                  WebApp Quản Lý Thú Y
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-[var(--ink-2)] hover:text-white transition-colors">
                  Dự Án BARKIT.VN
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-[var(--ink-2)] hover:text-white transition-colors">
                  Dự Án Cine Home
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="text-[var(--ink-2)] hover:text-white transition-colors">
                  Bàn Làm Việc Khách Hàng
                </Link>
              </li>
            </ul>
          </div>

          {/* Links Column 4: Hỗ Trợ & Chính Sách */}
          <div>
            <h4 className="text-xs font-mono text-[var(--ink-3)] uppercase tracking-wider mb-4">
              Hỗ Trợ & Chính Sách
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link href="/about" className="text-[var(--ink-2)] hover:text-white transition-colors">
                  Về Chúng Tôi
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[var(--ink-2)] hover:text-white transition-colors">
                  Liên Hệ & Báo Giá
                </Link>
              </li>
              <li>
                <span className="text-[11px] font-mono text-[var(--accent-mint)] px-2 py-0.5 rounded bg-[var(--accent-mint)]/10 border border-[var(--accent-mint)]/20 block w-fit mt-1">
                  Bảo Hành Trọn Đời 24/7
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs text-[var(--ink-3)]">
          <div className="font-mono">
            © 2026 THWEBSHOP & Nectarline Studio®. Bản quyền thuộc về THWEBSHOP.
          </div>
          <div className="flex items-center gap-6">
            <Link href="/contact" className="hover:text-white transition-colors">
              Chính Sách Bảo Mật
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Điều Khoản Dịch Vụ
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Chính Sách Hoàn Tiền
            </Link>
          </div>
        </div>

        {/* Wordmark */}
        <div
          aria-hidden="true"
          className="select-none pointer-events-none mt-12 text-center text-[16vw] font-light leading-none tracking-tighter opacity-15 bg-gradient-to-b from-[rgba(210,195,255,0.4)] to-transparent bg-clip-text text-transparent"
        >
          THWEBSHOP
        </div>
      </div>
    </footer>
  );
}
