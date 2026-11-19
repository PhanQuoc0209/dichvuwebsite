'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, Mail, ShieldCheck, Heart, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#08041a]/95 backdrop-blur-2xl text-slate-300 pt-16 pb-12 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 via-indigo-600 to-emerald-400 p-[1.5px] shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
                <div className="w-full h-full bg-[#0d0728] rounded-[10px] flex items-center justify-center">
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
              </div>
              <div className="flex items-baseline tracking-tight">
                <span className="text-2xl font-black text-white font-sans tracking-tight">pvq</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mx-0.5 inline-block animate-pulse" />
                <span className="text-2xl font-extrabold text-white tracking-tight font-sans">web</span>
              </div>
            </Link>
            
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm">
              Nền tảng kho mẫu website chất lượng cao, tối ưu chuẩn SEO Google, tương thích 100% mobile và tích hợp thanh toán VietQR tự động. Bàn giao nhanh chóng trong 24 giờ.
            </p>

            <div className="space-y-2 text-xs text-slate-300 pt-2 font-medium">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-white font-bold">Hotline: 0981.427.229</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-indigo-400" />
                <span>Email: hello@pvqweb.vn</span>
              </div>
            </div>
          </div>

          {/* Links Column 1: Mẫu website */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Mẫu Website Hot
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link href="/" className="text-slate-300 hover:text-white transition-colors">
                  Wolf Terra — Gốm Sứ
                </Link>
              </li>
              <li>
                <Link href="/" className="text-slate-300 hover:text-white transition-colors">
                  Wolf PC — Máy Tính Gaming
                </Link>
              </li>
              <li>
                <Link href="/" className="text-slate-300 hover:text-white transition-colors">
                  Maison Vell — 3D Runway
                </Link>
              </li>
              <li>
                <Link href="/" className="text-slate-300 hover:text-white transition-colors">
                  Offcut Streetwear 3D
                </Link>
              </li>
              <li>
                <Link href="/" className="text-slate-300 hover:text-white transition-colors">
                  VirtualFit — visionOS
                </Link>
              </li>
            </ul>
          </div>

          {/* Links Column 2: Dịch vụ */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Dịch Vụ pvq.web
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link href="/services" className="text-slate-300 hover:text-white transition-colors">
                  Thiết Kế Web Theo Yêu Cầu
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-slate-300 hover:text-white transition-colors">
                  Bảng Giá Trọn Gói
                </Link>
              </li>
              <li>
                <Link href="/custom-design" className="text-slate-300 hover:text-white transition-colors">
                  May Đo Phần Mềm & App
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-300 hover:text-white transition-colors">
                  Về pvq.web Studio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-300 hover:text-white transition-colors">
                  Liên Hệ & Hỗ Trợ
                </Link>
              </li>
            </ul>
          </div>

          {/* Links Column 3: Cam kết */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Cam Kết & Bảo Hành
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Bảo hành kỹ thuật trọn đời</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                <span>Bàn giao trong 24 giờ</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Tặng Hosting SSD NVMe</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Tặng tên miền .COM quốc tế</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Hỗ trợ kỹ thuật 24/7 qua Zalo</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 pvq.web. Tất cả quyền được bảo lưu. Thiết kế & vận hành bởi pvq.web Studio.</p>
          <div className="flex items-center gap-6">
            <Link href="/" className="hover:text-white transition-colors">Chính sách bảo mật</Link>
            <Link href="/" className="hover:text-white transition-colors">Điều khoản dịch vụ</Link>
            <Link href="/dashboard" className="hover:text-white transition-colors">Cổng khách hàng</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
