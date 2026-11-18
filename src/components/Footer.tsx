'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, Mail, ShieldCheck, Heart, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-slate-200 bg-slate-50 text-slate-700 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-200">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-8 h-8 rounded-xl bg-slate-900 flex items-center justify-center p-1.5 shadow-sm">
                <svg
                  className="w-4 h-4 text-white"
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
              <div className="flex items-baseline">
                <span className="text-2xl font-black text-slate-950 font-sans tracking-tight">pvq</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#84cc16] mx-0.5 inline-block" />
                <span className="text-2xl font-extrabold text-slate-950 tracking-tight font-sans">web</span>
              </div>
            </Link>
            
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-sm">
              Nền tảng kho mẫu website chất lượng cao, tối ưu chuẩn SEO Google, tương thích 100% mobile và tích hợp thanh toán VietQR tự động. Bàn giao nhanh chóng trong 24 giờ.
            </p>

            <div className="space-y-2 text-xs text-slate-600 pt-2 font-medium">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-lime-600" />
                <span className="text-slate-900 font-bold">Hotline: 0981.427.229</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-lime-600" />
                <span>Email: hello@pvqweb.vn</span>
              </div>
            </div>
          </div>

          {/* Links Column 1: Mẫu website */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">
              Mẫu Website Hot
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link href="/" className="text-slate-600 hover:text-slate-950 transition-colors">
                  Wolf Terra — Gốm Sứ
                </Link>
              </li>
              <li>
                <Link href="/" className="text-slate-600 hover:text-slate-950 transition-colors">
                  Wolf PC — Máy Tính Gaming
                </Link>
              </li>
              <li>
                <Link href="/" className="text-slate-600 hover:text-slate-950 transition-colors">
                  Maison Vell — 3D Runway
                </Link>
              </li>
              <li>
                <Link href="/" className="text-slate-600 hover:text-slate-950 transition-colors">
                  Offcut Streetwear 3D
                </Link>
              </li>
              <li>
                <Link href="/" className="text-slate-600 hover:text-slate-950 transition-colors">
                  VirtualFit — visionOS
                </Link>
              </li>
            </ul>
          </div>

          {/* Links Column 2: Dịch vụ */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">
              Dịch Vụ pvq.web
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link href="/services" className="text-slate-600 hover:text-slate-950 transition-colors">
                  Thiết Kế Web Theo Yêu Cầu
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-slate-600 hover:text-slate-950 transition-colors">
                  Bảng Giá Trọn Gói
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-slate-600 hover:text-slate-950 transition-colors">
                  Tối Ưu Chuẩn SEO Google
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-slate-600 hover:text-slate-950 transition-colors">
                  Tích Hợp VietQR & MoMo
                </Link>
              </li>
              <li>
                <Link href="/custom-design" className="text-slate-600 hover:text-slate-950 transition-colors">
                  Lập Trình Web App / POS
                </Link>
              </li>
            </ul>
          </div>

          {/* Links Column 3: Hỗ trợ */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">
              Hỗ Trợ & Chính Sách
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link href="/about" className="text-slate-600 hover:text-slate-950 transition-colors">
                  Về Chúng Tôi
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-600 hover:text-slate-950 transition-colors">
                  Liên Hệ & Bản Đồ
                </Link>
              </li>
              <li>
                <span className="text-slate-600">Bảo Hành Kỹ Thuật Trọn Đời</span>
              </li>
              <li>
                <span className="text-slate-600">Tặng Tên Miền & Hosting SSD</span>
              </li>
              <li>
                <span className="text-slate-600">Hỗ Trợ 24/7 Qua Zalo</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} <strong>pvq.web</strong>. Tất cả quyền được bảo lưu.
          </div>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-emerald-600 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Máy chủ ổn định 99.99% SLA
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
