'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { THWEBSHOP_PACKAGES } from '@/lib/data';
import { 
  Check, X, Sparkles, HelpCircle, ArrowRight, 
  ShieldCheck, Server, Zap, Globe, Gift, Phone 
} from 'lucide-react';

export default function PricingPage() {
  const { openConsultation, formatPrice, currency, toggleCurrency } = useApp();

  const comparisonFeatures = [
    { name: 'Tặng Tên Miền Quốc Tế .COM (1 năm)', landing: '✓ Có', corp: '✓ Có', ecom: '✓ Có', app: '✓ Có' },
    { name: 'Tặng Hosting SSD NVMe Cloud (1 năm)', landing: '1 GB', corp: '3 GB', ecom: '5 GB', app: 'Cloud Server Riêng' },
    { name: 'Chứng Chỉ Bảo Mật SSL Trọn Đời', landing: '✓ Có', corp: '✓ Có', ecom: '✓ Có', app: '✓ Có' },
    { name: 'Giao Diện Chuẩn Responsive Mobile', landing: '✓ Có', corp: '✓ Có', ecom: '✓ Có', app: '✓ Có' },
    { name: 'Tối Ưu Cấu Trúc Chuẩn SEO Google', landing: 'Cơ bản', corp: 'Chuyên sâu', ecom: 'Chuyên sâu', app: 'Tối ưu hệ thống' },
    { name: 'Tích Hợp Quét Mã Thanh Toán VietQR', landing: '—', corp: 'Tùy chọn', ecom: '✓ Tự động', app: '✓ Tự động' },
    { name: 'Hệ Thống Quản Trị Tiếng Việt Dễ Dùng', landing: '✓ Có', corp: '✓ Có', ecom: '✓ Có', app: 'Phân quyền đa cấp' },
    { name: 'Hỗ Trợ Nhập Liệu Nội Dung Ban Đầu', landing: '1 Trang', corp: '10 Bài viết', ecom: '20 Sản phẩm', app: 'Theo yêu cầu' },
    { name: 'Bảo Hành & Hỗ Trợ Kỹ Thuật', landing: 'Trọn đời', corp: 'Trọn đời', ecom: 'Trọn đời', app: 'Trọn đời 24/7' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-20">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="chip-base text-[var(--accent-mint)]">
          BẢNG GIÁ THIẾT KẾ WEBSITE & DỊCH VỤ TRỌN GÓI
        </div>
        <h1 className="text-4xl sm:text-6xl font-light tracking-tight text-white leading-tight">
          Chi phí minh bạch, <br />
          <span className="serif-italic text-[var(--peri-2)]">cam kết không phát sinh.</span>
        </h1>
        <p className="text-base text-[var(--ink-2)] font-light leading-relaxed">
          Tất cả các gói thiết kế đều được <strong>tặng kèm Tên miền quốc tế .com + Hosting SSD NVMe tốc độ cao 1 năm</strong> và chứng chỉ bảo mật SSL miễn phí trọn đời.
        </p>

        {/* Currency Toggle */}
        <div className="pt-2 flex items-center justify-center gap-3">
          <button
            onClick={toggleCurrency}
            className="px-3.5 py-1.5 rounded-full glass-surface border border-[var(--line-strong)] text-xs font-mono text-white flex items-center gap-2 hover:scale-105 transition-all"
          >
            <span>Hiển thị tiền tệ:</span>
            <strong className="text-[var(--accent-mint)]">{currency === 'VND' ? 'VNĐ (đ)' : 'USD ($)'}</strong>
            <span className="text-[10px] text-[var(--ink-3)]">⇄ Nhấn để đổi</span>
          </button>
        </div>
      </div>

      {/* 4 CORE PACKAGES FROM THWEBSHOP */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {THWEBSHOP_PACKAGES.map((pkg) => (
          <div
            key={pkg.id}
            className={`p-6 rounded-3xl flex flex-col justify-between space-y-6 transition-all ${
              pkg.popular
                ? 'glass-surface border-2 border-[var(--peri)] shadow-2xl relative'
                : 'glass-card border border-[var(--line)]'
            }`}
          >
            {pkg.popular && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[10px] font-mono uppercase bg-[var(--peri)] text-white shadow-md font-semibold">
                {pkg.badge}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold text-white">{pkg.name}</h3>
                <p className="text-xs text-[var(--ink-2)] mt-1.5 leading-relaxed min-h-[36px]">
                  {pkg.tagline}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-3xl font-mono font-bold text-white">
                  {formatPrice(pkg.priceVND, pkg.priceUSD)}
                </div>
                <div className="text-[11px] font-mono text-[var(--accent-mint)] mt-1">
                  Hoàn thành: {pkg.deliveryTime}
                </div>
              </div>

              {/* Bonus Gifts */}
              <div className="p-3 rounded-xl bg-purple-950/30 border border-[var(--accent-mint)]/30 space-y-1">
                <span className="text-[11px] font-mono text-[var(--accent-mint)] font-semibold flex items-center gap-1.5">
                  <Gift className="w-3.5 h-3.5" /> Quà Tặng Khủng Đi Kèm:
                </span>
                <ul className="text-[11px] text-[var(--ink-2)] space-y-0.5">
                  {pkg.bonusGifts.slice(0, 2).map((g, i) => (
                    <li key={i}>• {g}</li>
                  ))}
                </ul>
              </div>

              {/* Features */}
              <div className="space-y-2">
                <span className="text-[11px] font-mono uppercase text-[var(--ink-3)] block">
                  Tính năng bao gồm:
                </span>
                <ul className="space-y-1.5 text-xs text-[var(--ink-2)]">
                  {pkg.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[var(--accent-mint)] shrink-0 mt-0.5" />
                      <span className="text-[11px] leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--line)]">
              <button
                onClick={openConsultation}
                className={`w-full py-3 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-2 ${
                  pkg.popular
                    ? 'bg-[var(--peri)] hover:bg-[var(--peri-2)] text-white shadow-lg shadow-[var(--peri)]/40'
                    : 'bg-white/10 hover:bg-white/15 text-white border border-white/20'
                }`}
              >
                <span>Đăng Ký Tư Vấn Gói Này</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* TEMPLATE MARKETPLACE PROMO BANNER */}
      <div className="rounded-3xl bg-gradient-to-r from-[#180e46] via-[#120a34] to-[#0a0524] border border-[var(--line-strong)] p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl">
        <div className="space-y-3 max-w-2xl">
          <span className="chip-base text-[var(--accent-mint)]">
            TIẾT KIỆM NGÂN SÁCH VỚI MẪU CÓ SẴN
          </span>
          <h3 className="text-3xl font-light text-white">
            Bạn cần website nhanh với chi phí tiết kiệm nhất?
          </h3>
          <p className="text-sm text-[var(--ink-2)] leading-relaxed">
            Chọn ngay trong kho giao diện thiết kế sẵn của THWEBSHOP. Giá chỉ từ <strong>750.000 đ – 1.200.000 đ</strong>, bàn giao và kích hoạt trong vòng 24 giờ.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[var(--ink-3)] pt-1">
            <span>✓ Đầy đủ ngành nghề</span>
            <span>✓ Tối ưu sẵn trên mobile</span>
            <span>✓ Hỗ trợ thay đổi nội dung miễn phí</span>
          </div>
        </div>

        <Link
          href="/explore"
          className="btn-primary shrink-0 !h-14 !px-8 !text-sm"
        >
          <span>Khám Phá Kho Mẫu Web</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* DETAILED COMPARISON TABLE */}
      <div className="space-y-6">
        <h3 className="text-2xl font-light text-white text-center">
          Bảng So Sánh Tính Năng Chi Tiết Các Gói
        </h3>

        <div className="rounded-3xl glass-surface border border-[var(--line)] overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--line)] bg-[#140c44]/80 text-[var(--ink-3)] font-mono uppercase">
                <th className="p-4 sm:p-5">Hạng mục & Tiêu chí</th>
                <th className="p-4 sm:p-5">Landing Page (1.8tr)</th>
                <th className="p-4 sm:p-5 text-[var(--peri-2)]">Doanh Nghiệp (3.5tr)</th>
                <th className="p-4 sm:p-5">Bán Hàng E-com (5.5tr)</th>
                <th className="p-4 sm:p-5">Web App (Từ 8tr)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)] text-[var(--ink-2)]">
              {comparisonFeatures.map((row, idx) => (
                <tr key={idx} className="hover:bg-white/5 transition-colors">
                  <td className="p-4 sm:p-5 font-medium text-white">{row.name}</td>
                  <td className="p-4 sm:p-5 font-mono">{row.landing}</td>
                  <td className="p-4 sm:p-5 font-mono text-[var(--peri-2)] font-semibold">{row.corp}</td>
                  <td className="p-4 sm:p-5 font-mono text-[var(--accent-mint)]">{row.ecom}</td>
                  <td className="p-4 sm:p-5 font-mono">{row.app}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
