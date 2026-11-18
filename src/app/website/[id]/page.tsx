'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { 
  Monitor, Tablet, Smartphone, Star, CheckCircle2, 
  ArrowRight, ShieldCheck, Zap, Globe, Code2, Server, 
  Sparkles, Layers, Check, ChevronLeft, Gift, Phone 
} from 'lucide-react';

export default function WebsiteDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { templates, openLiveDemo, openCheckout, openConsultation, formatPrice } = useApp();

  const templateId = params.id as string;
  const template = templates.find((t) => t.id === templateId) || templates[0];

  const [activePreviewDevice, setActivePreviewDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [interactiveMode, setInteractiveMode] = useState<boolean>(true);

  if (!template) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-light text-white">Không tìm thấy mẫu website</h2>
        <Link href="/explore" className="btn-primary">
          Quay lại kho giao diện
        </Link>
      </div>
    );
  }

  const is3D =
    template.demoType === 'maison-vell' ||
    template.demoType === 'offcut' ||
    template.demoType === 'offcut-atelier' ||
    template.demoType === 'virtual-fit' ||
    template.demoType === 'spin-product' ||
    template.demoType === 'try-the-look' ||
    template.demoType === 'novu-london';

  const demoMap: Record<string, string> = {
    'maison-vell': '/demos/maison-vell.html',
    'offcut': '/demos/offcut.html',
    'offcut-atelier': '/demos/offcut-atelier.html',
    'virtual-fit': '/demos/virtual-fit.html',
    'spin-product': '/demos/spin-product.html',
    'try-the-look': '/demos/try-the-look.html',
    'novu-london': '/demos/novu-london.html'
  };
  const demoUrl = demoMap[template.demoType] || '/demos/maison-vell.html';

  const allImages = [template.previewImage, ...(template.galleryImages || [])];
  const currentImage = allImages[activeImageIndex] || template.previewImage;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Breadcrumb / Back Link */}
      <div className="flex items-center gap-2 text-xs font-mono text-[var(--ink-3)]">
        <Link href="/explore" className="hover:text-white transition-colors flex items-center gap-1">
          <ChevronLeft className="w-4 h-4" />
          <span>Kho Giao Diện</span>
        </Link>
        <span>/</span>
        <span className="text-[var(--ink-2)]">{template.category}</span>
        <span>/</span>
        <span className="text-white font-medium">{template.name}</span>
      </div>

      {/* Main Title & Hero Highlights */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3 max-w-3xl">
          <div className="flex items-center gap-2">
            <span className="chip-base text-[var(--accent-mint)]">
              {template.category}
            </span>
            {template.badgeText && (
              <span className="chip-base text-[var(--peri-2)]">
                {template.badgeText}
              </span>
            )}
            <div className="flex items-center gap-1 text-xs text-amber-300 ml-2">
              <Star className="w-3.5 h-3.5 fill-amber-300" />
              <span className="font-mono">{template.rating}</span>
              <span className="text-[var(--ink-3)]">({template.reviewsCount} đánh giá hài lòng)</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-light tracking-tight text-white">
            {template.name}
          </h1>
          <p className="text-base sm:text-lg text-[var(--ink-2)] font-light leading-relaxed">
            {template.tagline}
          </p>
        </div>

        {/* Live Demo Trigger */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => openLiveDemo(template)}
            className="btn-primary"
          >
            <Monitor className="w-4 h-4" />
            <span>Xem Demo Trực Tiếp</span>
          </button>
        </div>
      </div>

      {/* Large Website Preview with Multi-Device Viewport Switcher */}
      <div className="space-y-4">
        {/* Viewport switch controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 p-1 rounded-xl bg-white/5 border border-white/10">
            <button
              onClick={() => setActivePreviewDevice('desktop')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                activePreviewDevice === 'desktop'
                  ? 'bg-[var(--peri)] text-white shadow-sm'
                  : 'text-[var(--ink-2)] hover:text-white'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>Máy tính (Desktop)</span>
            </button>
            <button
              onClick={() => setActivePreviewDevice('tablet')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                activePreviewDevice === 'tablet'
                  ? 'bg-[var(--peri)] text-white shadow-sm'
                  : 'text-[var(--ink-2)] hover:text-white'
              }`}
            >
              <Tablet className="w-3.5 h-3.5" />
              <span>Máy tính bảng (Tablet)</span>
            </button>
            <button
              onClick={() => setActivePreviewDevice('mobile')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                activePreviewDevice === 'mobile'
                  ? 'bg-[var(--peri)] text-white shadow-sm'
                  : 'text-[var(--ink-2)] hover:text-white'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Điện thoại (Mobile)</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            {is3D && (
              <div className="flex items-center gap-1 p-1 rounded-xl bg-purple-900/30 border border-purple-500/30">
                <button
                  onClick={() => setInteractiveMode(true)}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    interactiveMode
                      ? 'bg-[var(--accent-mint)] text-black font-semibold shadow-sm'
                      : 'text-[var(--ink-2)] hover:text-white'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>3D Tương Tác Trực Tiếp</span>
                </button>
                <button
                  onClick={() => setInteractiveMode(false)}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    !interactiveMode
                      ? 'bg-white/20 text-white font-semibold shadow-sm'
                      : 'text-[var(--ink-2)] hover:text-white'
                  }`}
                >
                  <span>Ảnh Lookbook</span>
                </button>
              </div>
            )}
            <div className="text-xs font-mono text-[var(--accent-mint)] hidden sm:block">
              Tương thích 100% Mobile & Desktop
            </div>
          </div>
        </div>

        {/* Frame Container */}
        <div className="p-3 sm:p-6 rounded-3xl glass-surface border border-[var(--line-strong)] shadow-2xl flex items-center justify-center bg-[#090520]">
          <div
            className={`transition-all duration-300 rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-[#0f0836] ${
              activePreviewDevice === 'desktop'
                ? 'w-full'
                : activePreviewDevice === 'tablet'
                ? 'w-[768px] max-w-full'
                : 'w-[390px] max-w-full'
            }`}
          >
            {/* Browser top chrome */}
            <div className="h-9 px-4 bg-[#140c48] border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
              </div>
              <div className="text-[11px] font-mono text-[var(--ink-3)] flex items-center gap-2">
                <ShieldCheck className="w-3 h-3 text-[var(--accent-mint)]" />
                <span>https://demo.thwebshop.com/{template.slug}</span>
              </div>
              <div className="text-[10px] font-mono text-[var(--accent-mint)]">
                {activePreviewDevice.toUpperCase()}
              </div>
            </div>

            {/* Main Interactive / Image Area */}
            {is3D && interactiveMode ? (
              <div className="relative w-full h-[620px] bg-black flex flex-col">
                <iframe
                  src={demoUrl}
                  title={template.name}
                  className="w-full flex-1 border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                />
                <div className="h-9 px-4 bg-[#0c0828] border-t border-white/10 flex items-center justify-between text-xs text-[var(--ink-3)] font-mono">
                  <span>✦ Thử nghiệm tương tác 3D trực tiếp trên khung máy ảo trên</span>
                  <a
                    href={demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[var(--accent-mint)] hover:underline flex items-center gap-1"
                  >
                    <span>Mở tab mới</span>
                    <Globe className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ) : (
              <div className="aspect-[16/9] w-full overflow-hidden bg-black/60 relative group">
                <img
                  src={currentImage}
                  alt={template.name}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button
                    onClick={() => openLiveDemo(template)}
                    className="px-5 py-2.5 rounded-xl bg-white text-black text-xs font-semibold hover:bg-gray-100 transition-colors shadow-2xl flex items-center gap-2"
                  >
                    <Monitor className="w-4 h-4" />
                    <span>Trải Nghiệm Demo Trực Tiếp</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Gallery Thumbnails */}
        {allImages.length > 1 && (
          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            {allImages.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIndex(idx)}
                className={`relative w-28 h-16 rounded-xl overflow-hidden border transition-all ${
                  activeImageIndex === idx
                    ? 'border-[var(--peri-2)] ring-2 ring-[var(--peri)]/40'
                    : 'border-white/10 opacity-70 hover:opacity-100'
                }`}
              >
                <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* TWO COLUMNS: Details & Action Purchase Blocks */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Specifications (7 cols) */}
        <div className="lg:col-span-7 space-y-8">
          {/* Overview */}
          <div className="space-y-3">
            <h3 className="text-xl font-light text-white">Mô Tả Chi Tiết Mẫu Giao Diện</h3>
            <p className="text-sm text-[var(--ink-2)] leading-relaxed">
              {template.fullDescription}
            </p>
          </div>

          {/* Included Pages Grid */}
          <div className="space-y-3">
            <h3 className="text-xl font-light text-white">Cấu Trúc Các Trang Đã Thiết Kế</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {template.includedPages.map((page, idx) => (
                <div key={idx} className="p-3.5 rounded-xl glass-card border border-[var(--line)] flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[var(--accent-mint)] shrink-0" />
                  <span className="text-xs font-medium text-white">{page}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Features */}
          <div className="space-y-3">
            <h3 className="text-xl font-light text-white">Tính Năng Công Nghệ Nổi Bật</h3>
            <div className="space-y-2">
              {template.features.map((feat, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-start gap-3">
                  <span className="text-xs font-mono text-[var(--peri-2)] font-bold pt-0.5">
                    0{idx + 1}
                  </span>
                  <span className="text-xs text-[var(--ink-2)] leading-relaxed">{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Pricing & Action Panels (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* ACTION: SỞ HỮU MẪU WEBSITE NÀY */}
          <div className="p-6 rounded-3xl glass-surface border-2 border-[var(--peri)] shadow-2xl space-y-6 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full text-xs font-mono uppercase bg-[var(--peri)]/20 text-white border border-[var(--peri)]/30 font-semibold">
                Sở Hữu Trọn Gói
              </span>
              <span className="text-[10px] font-mono text-[var(--accent-mint)]">
                Bàn Giao Trong 24 Giờ
              </span>
            </div>

            <div>
              <div className="text-3xl font-mono font-bold text-[var(--accent-mint)]">
                {formatPrice(template.priceVND, template.purchasePrice)}
              </div>
              {template.originalPriceVND && (
                <div className="text-xs font-mono text-[var(--ink-3)] line-through mt-0.5">
                  Giá gốc: {formatPrice(template.originalPriceVND)}
                </div>
              )}
              <p className="text-xs text-[var(--ink-2)] mt-2 leading-relaxed">
                Thanh toán một lần duy nhất, sở hữu vĩnh viễn không giới hạn thời gian sử dụng.
              </p>
            </div>

            {/* Quà tặng đi kèm */}
            <div className="p-3.5 rounded-2xl bg-purple-950/30 border border-[var(--accent-mint)]/30 space-y-2">
              <span className="text-xs font-mono text-[var(--accent-mint)] font-semibold flex items-center gap-1.5">
                <Gift className="w-4 h-4" /> Quà Tặng Khủng Đi Kèm:
              </span>
              <ul className="text-xs text-[var(--ink-2)] space-y-1.5">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[var(--accent-mint)]" />
                  <span>Tặng Tên miền quốc tế .com 1 năm</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[var(--accent-mint)]" />
                  <span>Tặng Hosting SSD NVMe Cloud 1 năm</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[var(--accent-mint)]" />
                  <span>Cài đặt chứng chỉ SSL Let's Encrypt</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[var(--accent-mint)]" />
                  <span>Hỗ trợ thay đổi thông tin liên hệ, logo & màu sắc</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => openCheckout(template, 'purchase')}
              className="w-full btn-primary justify-center !h-12 !text-sm"
            >
              <span>Chọn Mẫu & Nhận Quà Tặng</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* ACTION 2: TÙY CHỈNH THEO NHU CẦU RIÊNG */}
          <div className="p-6 rounded-3xl glass-card border border-[var(--line)] space-y-4">
            <h4 className="text-base font-light text-white">
              Cần tùy chỉnh mẫu này hoặc làm tính năng riêng?
            </h4>
            <p className="text-xs text-[var(--ink-2)] leading-relaxed">
              THWEBSHOP có thể bổ sung chức năng thanh toán quét mã VietQR, hệ thống đặt phòng, tích hợp phần mềm POS hoặc phát triển thêm các trang theo yêu cầu.
            </p>

            <button
              onClick={openConsultation}
              className="w-full py-2.5 rounded-xl border border-white/20 text-white hover:bg-white/10 text-xs font-medium transition-colors flex items-center justify-center gap-2"
            >
              <Phone className="w-3.5 h-3.5 text-[var(--accent-mint)]" />
              <span>Yêu Cầu Tư Vấn Tùy Chỉnh</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
