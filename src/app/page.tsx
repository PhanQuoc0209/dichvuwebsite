'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { THWEBSHOP_PACKAGES, THWEBSHOP_PROJECTS } from '@/lib/data';
import StudioDashboardPreview from '@/components/StudioDashboardPreview';
import TypingTerminal from '@/components/TypingTerminal';
import MiniLiveWebScreen from '@/components/MiniLiveWebScreen';
import { 
  ArrowRight, ArrowUpRight, Sparkles, Monitor, Smartphone, 
  Layers, CheckCircle2, Shield, Zap, TrendingUp, Compass, 
  ExternalLink, ChevronDown, Check, Star, Gift, Phone, Code2, 
  ShoppingBag, Calendar, HelpCircle, Lock, Eye 
} from 'lucide-react';

export default function HomePage() {
  const { templates, openLiveDemo, openCheckout, openConsultation, formatPrice, currency } = useApp();

  const featuredTemplates = templates.slice(0, 8);

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const categoriesList = [
    { name: 'Thời Trang & Bán Lẻ', slug: 'E-commerce', count: 14, img: 'https://thwebshop.com/frontend/assets/img/template-1.webp' },
    { name: 'Kiến Trúc & Nội Thất', slug: 'Business', count: 12, img: 'https://thwebshop.com/frontend/assets/img/template-2.webp' },
    { name: 'Nhà Hàng & Ẩm Thực', slug: 'Restaurant', count: 8, img: 'https://thwebshop.com/frontend/assets/img/template-3.webp' },
    { name: 'Bất Động Sản', slug: 'Real Estate', count: 8, img: 'https://thwebshop.com/frontend/assets/img/template-4.webp' },
    { name: 'Du Lịch & Khách Sạn', slug: 'Hotel', count: 9, img: 'https://thwebshop.com/frontend/assets/img/template-5.webp' },
    { name: 'Làm Đẹp & Mỹ Phẩm', slug: 'Beauty', count: 7, img: 'https://thwebshop.com/frontend/assets/img/template-8.webp' },
    { name: 'Giáo Dục & Khóa Học', slug: 'Education', count: 6, img: 'https://thwebshop.com/frontend/assets/img/template-6.webp' },
    { name: 'Công Nghệ & Web App', slug: 'Landing Page', count: 16, img: 'https://thwebshop.com/frontend/assets/img/template-7.webp' },
  ];

  const faqs = [
    {
      q: 'Chi phí thiết kế website hoặc phát triển phần mềm là bao nhiêu?',
      a: 'Chi phí phụ thuộc vào quy mô, tính năng và mức độ tùy chỉnh của từng dự án. Khách hàng có thể chọn mẫu có sẵn với giá siêu ưu đãi từ 750.000 đ – 1.200.000 đ, hoặc gói thiết kế trọn gói từ 1.800.000 đ – 5.500.000 đ tặng kèm tên miền quốc tế .com và hosting SSD NVMe 1 năm.'
    },
    {
      q: 'Thời gian hoàn thành một website hoặc dự án thường mất bao lâu?',
      a: 'Đối với website chọn mẫu có sẵn, chúng tôi kích hoạt và bàn giao trong 24 – 48 giờ. Đối với dự án thiết kế trọn gói theo yêu cầu, thời gian trung bình từ 3 – 7 ngày làm việc.'
    },
    {
      q: 'Website có tương thích tốt với điện thoại di động và máy tính bảng không?',
      a: '100% website do THWEBSHOP phát triển đều chuẩn Responsive Mobile-First, tự động co giãn tối ưu trên mọi màn hình điện thoại iPhone, Android, iPad và màn hình máy tính.'
    },
    {
      q: 'Website có được tối ưu SEO và tốc độ tải trang không?',
      a: 'Tất cả mã nguồn đều được tối ưu chuẩn SEO on-page của Google, cấu trúc thẻ meta, sơ đồ sitemap XML, và đạt điểm tốc độ cao trên Google PageSpeed Insights.'
    },
    {
      q: 'Sau khi bàn giao, tôi có thể tự cập nhật nội dung được không?',
      a: 'Chắc chắn được. Chúng tôi trang bị trang quản trị trực quan hoàn toàn bằng tiếng Việt, kèm video hướng dẫn 1-1 để bạn có thể tự thay đổi bài viết, sản phẩm, giá bán, hình ảnh bất cứ lúc nào.'
    }
  ];

  return (
    <div className="space-y-28 sm:space-y-36 pb-20">
      {/* SECTION 1: HERO */}
      <section className="relative min-h-[90vh] flex flex-col justify-center px-4 sm:px-6 lg:px-8 pt-8 sm:pt-14">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(120,124,220,0.18)] border border-[rgba(200,200,255,0.2)] backdrop-blur-md">
              <span className="live-dot" />
              <span className="text-xs font-mono text-[var(--ink-2)]">
                THWEBSHOP & Nectarline Studio · Đồng Hành Chuyển Đổi Số
              </span>
            </div>

            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight text-white leading-[1.08]">
                Biến ý tưởng thành <br />
                <span className="serif-italic text-[var(--peri-2)] font-normal">
                  sản phẩm số thực tế.
                </span>
              </h1>
              <p className="text-lg sm:text-xl font-light text-[var(--ink-2)] max-w-xl leading-relaxed pt-2">
                Từ website bán hàng, landing page chuyển đổi đến hệ thống quản lý chuyên sâu cho doanh nghiệp của bạn. Giá trọn gói chỉ từ <strong>750.000 đ</strong>, tặng tên miền và hosting.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                href="/explore"
                className="btn-primary"
              >
                <span>Xem Mẫu Giao Diện</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                onClick={openConsultation}
                className="btn-ghost"
              >
                <Sparkles className="w-4 h-4 text-[var(--accent-mint)]" />
                <span>Nhận Tư Vấn Miễn Phí</span>
              </button>
            </div>

            {/* Trust signals */}
            <div className="pt-6 flex flex-wrap items-center gap-6 text-xs font-mono text-[var(--ink-3)]">
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[var(--accent-mint)]" /> Tặng Tên Miền .COM & Hosting
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[var(--accent-mint)]" /> Kích Hoạt Trong 24h
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[var(--accent-mint)]" /> Bảo Hành Kỹ Thuật Trọn Đời
              </span>
            </div>
          </div>

          {/* Right Column: Realistic Browser Mockup & Floating Scroll Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative z-10 rounded-3xl glass-surface border border-[var(--line-strong)] shadow-2xl p-2.5 overflow-hidden group">
              {/* Browser chrome */}
              <div className="h-8 px-3 rounded-t-xl bg-[#150d44] border-b border-white/10 flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
                </div>
                <div className="text-[10px] font-mono text-[var(--ink-3)]">
                  thwebshop.com/mau-web
                </div>
                <div className="w-4" />
              </div>

              {/* Showcase Image with Floating Layer */}
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-black/50">
                <img
                  src="https://thwebshop.com/frontend/assets/img/template-1.webp"
                  alt="Fashion Store Website Showcase"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0830] via-transparent to-transparent opacity-80" />
                
                {/* Floating pill over image */}
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-2xl glass-nav border border-white/20 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-[var(--accent-mint)] block font-semibold">
                      Mẫu Nổi Bật · 750.000 đ
                    </span>
                    <span className="text-xs font-semibold text-white">Fashion Store Boutique</span>
                  </div>
                  <button
                    onClick={() => openLiveDemo(templates[0])}
                    className="px-3 py-1.5 rounded-xl bg-[var(--peri)] text-white text-[11px] font-semibold hover:bg-[var(--peri-2)] transition-colors flex items-center gap-1 shadow-md"
                  >
                    <span>Xem Demo</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>

            {/* Floating Bobbing Card */}
            <div className="hidden sm:flex absolute -bottom-8 -right-6 w-52 h-40 rounded-3xl glass-card border border-[rgba(210,210,255,0.3)] p-4 flex-col justify-between shadow-2xl backdrop-blur-xl z-20 hover:-translate-y-1 transition-transform">
              <div className="flex items-center gap-1.5 text-xs font-mono text-[var(--accent-mint)]">
                <Gift className="w-3.5 h-3.5" />
                <span>Quà Tặng Đi Kèm</span>
              </div>
              <div className="text-xs font-light text-white leading-tight">
                Tặng Tên miền .com <br />
                <span className="serif-italic text-[var(--peri-2)]">+ Hosting SSD 1 năm</span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[10px] font-mono text-[var(--ink-3)]">
                <span>Miễn phí 100%</span>
                <ChevronDown className="w-4 h-4 text-white animate-bounce" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: TỪ Ý TƯỞNG THÀNH SẢN PHẨM (4 GIẢI PHÁP TỪ THWEBSHOP) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="chip-base text-[var(--peri-2)]">GIẢI PHÁP DÀNH CHO BẠN</span>
          <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-white">
            Từ ý tưởng thành sản phẩm
          </h2>
          <p className="text-sm text-[var(--ink-2)]">
            Website, Landing Page hay phần mềm — chúng tôi cùng bạn tìm ra giải pháp phù hợp và đưa nó vào vận hành thực tế.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              step: '01',
              title: 'Thiết Kế Landing Page',
              tagline: 'Được thiết kế để chuyển đổi',
              desc: 'Tập trung vào một mục tiêu rõ ràng: thu hút sự chú ý, truyền tải giá trị và thúc đẩy khách hàng điền form, mua hàng ngay.',
              link: '/explore?cat=Landing Page',
              badge: 'Chuyển đổi cao'
            },
            {
              step: '02',
              title: 'Website Doanh Nghiệp',
              tagline: 'Chuẩn thương hiệu uy tín',
              desc: 'Giới thiệu công ty, hồ sơ năng lực, dịch vụ chuyên nghiệp, chuẩn SEO Google và khẳng định vị thế dẫn đầu trong ngành.',
              link: '/explore?cat=Business',
              badge: 'Chuẩn SEO'
            },
            {
              step: '03',
              title: 'Website Bán Hàng E-Commerce',
              tagline: 'Cửa hàng online tự động hóa',
              desc: 'Bán hàng đa kênh, giỏ hàng mượt mà, tích hợp thanh toán quét mã QR VietQR tự động, quản lý kho hàng và đơn hàng thông minh.',
              link: '/explore?cat=E-commerce',
              badge: 'Quét mã VietQR'
            },
            {
              step: '04',
              title: 'Phần Mềm & Web App',
              tagline: 'May đo theo quy trình vận hành',
              desc: 'Số hóa quản lý bán hàng POS, quản lý phòng khám thú y/y tế, hệ thống đặt phòng trực tuyến theo đúng nhu cầu riêng biệt.',
              link: '/custom-design',
              badge: 'May đo riêng'
            }
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl glass-card border border-[var(--line)] flex flex-col justify-between space-y-6 hover:border-[var(--peri-2)] transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-mono font-light text-[var(--peri-2)]">{item.step}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/10 text-[var(--accent-mint)]">
                    {item.badge}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-white">{item.title}</h3>
                  <div className="text-xs font-mono text-[var(--peri-2)] mt-0.5">{item.tagline}</div>
                </div>
                <p className="text-xs text-[var(--ink-2)] leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <Link
                href={item.link}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--peri-2)] hover:text-white pt-3 border-t border-[var(--line)]"
              >
                <span>Xem chi tiết giải pháp</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: KHÁM PHÁ GIAO DIỆN (8 MẪU TỪ THWEBSHOP) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--line)] pb-6">
          <div>
            <div className="chip-base text-[var(--peri-2)] mb-2">
              KHO GIAO DIỆN THIẾT KẾ SẴN
            </div>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-white">
              Khám phá giao diện phù hợp với doanh nghiệp của bạn
            </h2>
            <p className="text-sm text-[var(--ink-2)] max-w-xl mt-1">
              Tham khảo những mẫu website được thiết kế theo nhiều lĩnh vực, tối ưu hiển thị trên desktop và mobile. Giá chỉ từ <strong>750.000 đ</strong>.
            </p>
          </div>

          <Link
            href="/explore"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--peri-2)] hover:text-white transition-colors"
          >
            <span>Xem tất cả mẫu giao diện</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Grid of Templates with "Xem mẫu" and "Chọn mẫu này" */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredTemplates.map((item) => {
            const isInteractive = [
              'maison-vell', 'offcut', 'offcut-atelier', 'virtual-fit',
              'spin-product', 'try-the-look', 'novu-london'
            ].includes(item.demoType);
            const displayDomain = item.domainPreview || `${item.slug}.mrweb.vn`;

            return (
              <div
                key={item.id}
                className="glass-card rounded-3xl overflow-hidden border border-white/10 flex flex-col group transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--peri-2)]/60 hover:shadow-[0_16px_40px_rgba(111,120,255,0.22)] bg-[#0d0830]/85"
              >
                {/* Browser Window Mockup (mrweb.vn iScreen style) */}
                <div className="relative overflow-hidden bg-black/50 border-b border-white/10">
                  {/* Browser Bar (sBar) with macOS Dots and Domain Name */}
                  <div className="h-6 px-3 bg-[#130b42] border-b border-white/10 flex items-center justify-between select-none">
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    </div>
                    <div className="px-2 py-0.5 rounded bg-black/40 border border-white/10 flex items-center gap-1 text-[9px] font-mono text-[var(--ink-2)] truncate max-w-[150px]">
                      <Lock className="w-2.5 h-2.5 text-[var(--accent-mint)] shrink-0" />
                      <span className="truncate">{displayDomain}</span>
                    </div>
                    <span className="text-[9px] font-mono text-[var(--ink-3)] uppercase">
                      {isInteractive ? '3D' : 'WEB'}
                    </span>
                  </div>

                  {/* Scaled Live Web Screen Preview */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <MiniLiveWebScreen
                      demoUrl={item.demoUrl}
                      fallbackImage={item.previewImage}
                      title={item.name}
                      is360Video={item.demoType === 'spin-product' && !item.demoUrl}
                    />

                    <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5 z-10">
                      {item.sku && (
                        <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-black/80 text-white backdrop-blur-md border border-white/15">
                          {item.sku}
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-[#0d0830]/85 text-[var(--ink)] backdrop-blur-md border border-white/10">
                        {item.category}
                      </span>
                      {item.badgeText && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[var(--peri)]/90 text-white backdrop-blur-md shadow-sm font-semibold">
                          {item.badgeText}
                        </span>
                      )}
                      {item.demoUrl && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-gradient-to-r from-emerald-500/90 to-teal-500/90 text-white backdrop-blur-md shadow-sm flex items-center gap-1 font-semibold">
                          <Sparkles className="w-2.5 h-2.5 text-white" />
                          <span>3D Live</span>
                        </span>
                      )}
                    </div>

                    {/* Hover overlay with 2 action buttons */}
                    <div className="absolute inset-0 bg-[#0d0830]/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-3 backdrop-blur-sm z-20">
                      <button
                        onClick={() => openLiveDemo(item)}
                        className="px-3 py-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-white text-xs font-semibold border border-white/30 transition-all flex items-center gap-1 shadow-lg"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Xem mẫu</span>
                      </button>
                      <button
                        onClick={() => openCheckout(item, 'purchase')}
                        className="px-3.5 py-1.5 rounded-lg bg-[var(--peri)] hover:bg-[var(--peri-2)] text-white text-xs font-semibold shadow-lg shadow-[var(--peri)]/40 transition-all flex items-center gap-1"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Chọn mẫu</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-4 flex flex-col justify-between flex-1 space-y-3">
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-[var(--ink-3)] mb-1">
                      <span>{item.sku || `#${item.id.slice(-3)}`}</span>
                      <div className="flex items-center gap-1 text-amber-300">
                        <Star className="w-3 h-3 fill-amber-300" />
                        <span>{item.rating}</span>
                      </div>
                    </div>
                    <h3 className="text-sm font-semibold text-white group-hover:text-[var(--peri-2)] transition-colors truncate">
                      {item.name}
                    </h3>
                    <p className="text-[11px] text-[var(--ink-2)] line-clamp-1 mt-0.5">
                      {item.tagline}
                    </p>
                  </div>

                  {/* Pricing & 2 Buttons */}
                  <div className="pt-2.5 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-[var(--ink-3)] block font-mono">Giá trọn gói</span>
                      <span className="text-sm font-mono font-bold text-[var(--accent-mint)]">
                        {formatPrice(item.priceVND, item.purchasePrice)}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => openLiveDemo(item)}
                        className="p-1.5 rounded-lg text-[11px] text-[var(--ink-2)] hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                        title="Xem thử"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => openCheckout(item, 'purchase')}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[var(--peri)] hover:bg-[var(--peri-2)] text-white shadow-sm"
                      >
                        Chọn mẫu
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: 4 GÓI THIẾT KẾ TRỌN GÓI (TỪ BẢNG GIÁ THWEBSHOP) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="chip-base text-[var(--accent-mint)]">BẢNG GIÁ THIẾT KẾ TRỌN GÓI</span>
          <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-white">
            Gói dịch vụ minh bạch, không phát sinh chi phí
          </h2>
          <p className="text-sm text-[var(--ink-2)]">
            Tất cả các gói thiết kế đều được <strong>tặng kèm Tên miền quốc tế .com + Hosting SSD NVMe 1 năm</strong> và bảo hành trọn đời.
          </p>
        </div>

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
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-[10px] font-mono uppercase bg-[var(--peri)] text-white shadow-md font-semibold">
                  {pkg.badge}
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-white">{pkg.name}</h3>
                  <p className="text-xs text-[var(--ink-2)] mt-1 min-h-[32px]">
                    {pkg.tagline}
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-2xl font-mono font-bold text-white">
                    {formatPrice(pkg.priceVND, pkg.priceUSD)}
                  </div>
                  <div className="text-[11px] font-mono text-[var(--accent-mint)] mt-0.5">
                    Thời gian hoàn thành: {pkg.deliveryTime}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-[11px] font-mono uppercase text-[var(--ink-3)] block">
                    Tính năng nổi bật:
                  </span>
                  <ul className="space-y-1.5 text-xs text-[var(--ink-2)]">
                    {pkg.features.slice(0, 4).map((f, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[var(--accent-mint)] shrink-0 mt-0.5" />
                        <span className="text-[11px] leading-snug">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-3 rounded-xl bg-purple-950/20 border border-[var(--line)] space-y-1">
                  <span className="text-[10px] font-mono text-[var(--accent-mint)] font-semibold flex items-center gap-1">
                    <Gift className="w-3 h-3" /> Quà tặng đi kèm:
                  </span>
                  <p className="text-[10px] text-[var(--ink-3)]">
                    Tặng tên miền .com + Hosting SSD + SSL miễn phí
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--line)]">
                <button
                  onClick={openConsultation}
                  className={`w-full py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    pkg.popular
                      ? 'bg-[var(--peri)] hover:bg-[var(--peri-2)] text-white shadow-lg'
                      : 'bg-white/10 hover:bg-white/20 text-white'
                  }`}
                >
                  Đăng Ký Gói Này
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 5: NHỮNG GÌ THWEBSHOP ĐÃ LÀM (DỰ ÁN THỰC TẾ) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-[var(--line)] pb-6">
          <div>
            <span className="chip-base text-[var(--peri-2)]">DỰ ÁN CỦA TỤI MÌNH</span>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-white mt-1">
              Những gì THWEBSHOP đã làm
            </h2>
            <p className="text-sm text-[var(--ink-2)] max-w-xl mt-1">
              Thiết kế, build và launch những sản phẩm số sẵn sàng vận hành thực tế cho khách hàng.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {THWEBSHOP_PROJECTS.map((proj) => (
            <div
              key={proj.id}
              className="glass-surface rounded-3xl overflow-hidden border border-[var(--line-strong)] flex flex-col group"
            >
              <div className="aspect-[16/10] overflow-hidden bg-black/50 relative">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-mono bg-black/70 text-white backdrop-blur-md">
                  {proj.category}
                </div>
              </div>

              <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
                <div>
                  <h3 className="text-base font-semibold text-white group-hover:text-[var(--peri-2)] transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-[var(--ink-2)] mt-2 leading-relaxed">
                    {proj.description}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-[11px] text-[var(--accent-mint)] font-mono">
                  <strong>Kết quả:</strong> {proj.results}
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--line)]">
                  {proj.tags.map((t, i) => (
                    <span key={i} className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 text-[var(--ink-3)]">
                      #{t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 6: QUY TRÌNH 5 BƯỚC TRIỂN KHAI (TỪ THWEBSHOP) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="chip-base text-[var(--peri-2)]">QUY TRÌNH LÀM VIỆC</span>
          <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-white">
            Quy trình 5 bước triển khai
          </h2>
          <p className="text-xs sm:text-sm text-[var(--ink-2)]">
            Rõ ràng giúp bạn dễ theo dõi tiến độ, kiểm soát chất lượng và chủ động trong từng giai đoạn.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {[
            { step: '01', title: 'Tư vấn & Phân tích', desc: 'Tiếp nhận nhu cầu, mục tiêu kinh doanh, đối tượng khách hàng và các yêu cầu cụ thể.' },
            { step: '02', title: 'Lên Kế Hoạch', desc: 'Xác định cấu trúc website, chức năng cần có, công nghệ sử dụng và mốc thời gian bàn giao.' },
            { step: '03', title: 'Thiết Kế UI/UX', desc: 'Thiết kế giao diện hiện đại, tối ưu trải nghiệm người dùng, chuẩn nhận diện thương hiệu.' },
            { step: '04', title: 'Lập Trình & Kiểm Thử', desc: 'Viết mã nguồn chuẩn SEO, kiểm thử đa thiết bị desktop và mobile, đảm bảo vận hành trơn tru.' },
            { step: '05', title: 'Bàn Giao & Hỗ Trợ', desc: 'Bàn giao tài khoản quản trị, hướng dẫn sử dụng 1-1 và hỗ trợ kỹ thuật bảo hành trọn đời.' },
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-5 rounded-3xl glass-card border border-[var(--line)] flex flex-col justify-between space-y-4"
            >
              <span className="text-3xl font-mono font-light text-[var(--peri-2)]">{item.step}</span>
              <div className="space-y-1.5">
                <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                <p className="text-xs text-[var(--ink-2)] leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 7: STUDIO DASHBOARD & TERMINAL (CALM HIGH-TECH) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="chip-base text-[var(--accent-mint)]">HỆ THỐNG VẬN HÀNH THỜI GIAN THỰC</span>
            <h2 className="text-3xl sm:text-4xl font-light text-white">
              Quản lý website, đơn hàng và khách hàng tập trung
            </h2>
            <p className="text-sm text-[var(--ink-2)] leading-relaxed">
              Theo dõi tình trạng máy chủ, lưu lượng truy cập, tỷ lệ chuyển đổi và doanh số của từng website trên một bảng điều khiển duy nhất.
            </p>
          </div>
          <div className="lg:col-span-6">
            <TypingTerminal />
          </div>
        </div>
        <StudioDashboardPreview />
      </section>

      {/* SECTION 8: FAQ GIẢI ĐÁP THẮC MẮC (TỪ THWEBSHOP) */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="text-center space-y-2">
          <span className="chip-base text-[var(--peri-2)]">CÂU HỎI THƯỜNG GẶP</span>
          <h2 className="text-3xl font-light text-white">
            Giải đáp thắc mắc của bạn
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-2xl glass-card border border-[var(--line)] overflow-hidden"
            >
              <button
                onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                className="w-full p-4 sm:p-5 text-left text-sm font-medium text-white flex items-center justify-between gap-4"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-[var(--ink-3)] transition-transform shrink-0 ${
                  openFaqIndex === idx ? 'rotate-180 text-[var(--peri-2)]' : ''
                }`} />
              </button>
              {openFaqIndex === idx && (
                <div className="px-4 sm:px-5 pb-5 text-xs text-[var(--ink-2)] leading-relaxed border-t border-white/5 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 9: FINAL CTA BANNER */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="relative rounded-3xl glass-surface border border-[rgba(220,200,255,0.35)] p-8 sm:p-14 text-center space-y-6 overflow-hidden shadow-2xl bg-gradient-to-b from-[rgba(80,58,180,0.34)] to-[rgba(40,26,110,0.3)]">
          <span className="chip-base text-[var(--accent-mint)]">
            SẴN SÀNG XÂY DỰNG WEBSITE CHO THƯƠNG HIỆU CỦA BẠN?
          </span>

          <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-white leading-tight">
            Khởi tạo website chuyên nghiệp <br />
            <span className="serif-italic text-[var(--peri-2)]">ngay hôm nay.</span>
          </h2>

          <p className="text-xs sm:text-sm text-[var(--ink-2)] max-w-md mx-auto leading-relaxed">
            Chọn một mẫu giao diện ưng ý hoặc để lại thông tin để nhận tư vấn và báo giá thiết kế riêng trong vòng 15 phút.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/explore"
              className="btn-primary"
            >
              <span>Khám Phá Mẫu Giao Diện</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              onClick={openConsultation}
              className="btn-ghost"
            >
              <Phone className="w-4 h-4 text-[var(--accent-mint)]" />
              <span>Yêu Cầu Tư Vấn Nhanh</span>
            </button>
          </div>

          <div className="pt-2 text-xs font-mono text-[var(--ink-3)]">
            Tặng tên miền .com · Hosting SSD 1 năm · Bảo hành trọn đời 24/7
          </div>
        </div>
      </section>
    </div>
  );
}
