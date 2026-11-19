'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, Mail, ShieldCheck, Sparkles, MessageCircle } from 'lucide-react';
import PvqLogo from '@/components/PvqLogo';
import ScrollReveal from '@/components/ScrollReveal';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#08041a]/95 backdrop-blur-2xl text-slate-300 pt-16 pb-12 select-none overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <ScrollReveal direction="up" distance={24}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
            {/* Brand Column */}
            <div className="lg:col-span-2 space-y-4">
              <Link href="/" className="inline-block focus:outline-none">
                <PvqLogo className="w-10 h-10" textSize="text-2xl" />
              </Link>
              
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm">
                Nền tảng kho mẫu website chất lượng cao, tối ưu chuẩn SEO Google, tương thích 100% mobile và tích hợp thanh toán VietQR tự động. Bàn giao nhanh chóng trong 24 giờ.
              </p>

              <div className="space-y-2.5 text-xs text-slate-300 pt-2 font-medium">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#84cc16]" />
                  <a href="tel:0397475887" className="text-white font-bold hover:text-lime-400 transition-colors">
                    Hotline: 0397.475.887
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-3.5 h-3.5 text-blue-400" />
                  <a
                    href="https://zalo.me/0397475887"
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-200 hover:text-lime-400 transition-colors"
                  >
                    Zalo tư vấn: 0397.475.887
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-indigo-400" />
                  <a href="mailto:hello@pvqweb.vn" className="hover:text-lime-400 transition-colors">
                    Email: hello@pvqweb.vn
                  </a>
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
                    Wolf PC — Gaming Gear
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
                    Novu® London 3D Orbit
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
                  <ShieldCheck className="w-3.5 h-3.5 text-[#84cc16] shrink-0" />
                  <span>Bảo hành kỹ thuật trọn đời</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span>Bàn giao trong 24 giờ</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#84cc16]" />
                  <span>Tặng Hosting SSD NVMe</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#84cc16]" />
                  <span>Tặng tên miền .COM quốc tế</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#84cc16]" />
                  <a href="https://zalo.me/0397475887" className="hover:text-lime-300 transition-colors">
                    Hỗ trợ 24/7 qua Zalo (0397475887)
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </ScrollReveal>

        {/* Bottom copyright & links */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 pvq.web. Tất cả quyền được bảo lưu. Hotline: 0397.475.887</p>
          <div className="flex items-center gap-6">
            <Link href="/" className="hover:text-white transition-colors">Chính sách bảo mật</Link>
            <Link href="/" className="hover:text-white transition-colors">Điều khoản dịch vụ</Link>
            <Link href="/dashboard" className="hover:text-white transition-colors">Cổng khách hàng</Link>
          </div>
        </div>

        {/* ========================================================
            GIANT WORDMARK AT THE BOTTOM (EXACT MATCH TO MRWEB VIDEO 2)
            ======================================================== */}
        <div className="pt-10 -mb-4 overflow-hidden pointer-events-none text-center">
          <span className="text-[13vw] sm:text-[15vw] font-black text-white/[0.04] leading-none tracking-tighter uppercase font-sans select-none block">
            pvq.web
          </span>
        </div>

      </div>
    </footer>
  );
}
