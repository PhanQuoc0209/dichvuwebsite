'use client';

import React, { useState, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { WebsiteCategory, WebsiteTemplate } from '@/lib/types';
import { 
  Search, Filter, Monitor, Star, ArrowUpRight, 
  Check, SlidersHorizontal, ArrowUpDown, Sparkles, CheckCircle2, 
  Gift, Phone, Eye 
} from 'lucide-react';
import MiniLiveWebScreen from '@/components/MiniLiveWebScreen';

const CATEGORIES: WebsiteCategory[] = [
  'All',
  'E-commerce',
  'Business',
  'Restaurant',
  'Real Estate',
  'Hotel',
  'Beauty',
  'Education',
  'Landing Page'
];

function ExploreContent() {
  const { templates, openLiveDemo, openCheckout, openConsultation, formatPrice } = useApp();
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('cat') as WebsiteCategory || 'All';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<WebsiteCategory>(
    CATEGORIES.includes(initialCategory) ? initialCategory : 'All'
  );
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');

  const filteredTemplates = useMemo(() => {
    return templates.filter((t) => {
      // Category filter
      if (selectedCategory !== 'All' && t.category !== selectedCategory) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = t.name.toLowerCase().includes(query);
        const matchesDesc = t.description.toLowerCase().includes(query);
        const matchesTagline = t.tagline.toLowerCase().includes(query);
        const matchesTech = t.techStack.some(tech => tech.toLowerCase().includes(query));
        if (!matchesName && !matchesDesc && !matchesTagline && !matchesTech) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') {
        return a.priceVND - b.priceVND;
      }
      if (sortBy === 'price-high') {
        return b.priceVND - a.priceVND;
      }
      if (sortBy === 'rating') {
        return b.rating - a.rating;
      }
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [templates, selectedCategory, searchQuery, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header Banner */}
      <div className="space-y-4 max-w-3xl">
        <div className="chip-base text-[var(--peri-2)]">
          KHO GIAO DIỆN THIẾT KẾ CHUẨN SEO
        </div>
        <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-white">
          Chọn giao diện phù hợp. <br />
          <span className="serif-italic text-[var(--peri-2)]">Bắt đầu nhanh hơn.</span>
        </h1>
        <p className="text-sm sm:text-base text-[var(--ink-2)] font-light leading-relaxed">
          Tham khảo các mẫu website được thiết kế theo nhiều lĩnh vực ngành nghề, tối ưu hiển thị hoàn hảo trên desktop và mobile. Sở hữu trọn gói chỉ từ <strong>750.000 đ</strong>, tặng kèm Tên miền .com và Hosting SSD 1 năm.
        </p>
      </div>

      {/* Control Bar: Search & Category Pills */}
      <div className="space-y-6 pt-2">
        {/* Search & Sort row */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Search bar */}
          <div className="relative flex-1 max-w-lg">
            <Search className="w-4 h-4 text-[var(--ink-3)] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Tìm kiếm mẫu phù hợp (e.g. Thời trang, Nhà hàng, Bất động sản, Mỹ phẩm)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-[var(--line)] text-sm text-white placeholder-[var(--ink-3)] focus:border-[var(--peri)] focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[var(--ink-3)] hover:text-white"
              >
                Xóa
              </button>
            )}
          </div>

          {/* Sort selector */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 border border-[var(--line)] text-xs text-[var(--ink-2)]">
              <ArrowUpDown className="w-3.5 h-3.5 text-[var(--ink-3)]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent text-white focus:outline-none cursor-pointer"
              >
                <option value="featured" className="bg-[#140c48]">Mẫu Mới & Nổi Bật</option>
                <option value="price-low" className="bg-[#140c48]">Giá: Thấp đến Cao</option>
                <option value="price-high" className="bg-[#140c48]">Giá: Cao đến Thấp</option>
                <option value="rating" className="bg-[#140c48]">Đánh Giá Cao Nhất</option>
              </select>
            </div>

            <button
              onClick={openConsultation}
              className="px-3.5 py-2 rounded-xl bg-[var(--accent-mint)]/10 hover:bg-[var(--accent-mint)]/20 border border-[var(--accent-mint)]/30 text-xs font-semibold text-[var(--accent-mint)] transition-colors flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Tư Vấn Thiết Kế Riêng</span>
            </button>
          </div>
        </div>

        {/* Category Pills Strip */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const labelMap: Record<string, string> = {
              'All': 'Tất cả lĩnh vực',
              'E-commerce': 'Thời trang & Bán hàng',
              'Business': 'Nội thất & Doanh nghiệp',
              'Restaurant': 'Nhà hàng & Ẩm thực',
              'Real Estate': 'Bất động sản',
              'Hotel': 'Du lịch & Khách sạn',
              'Beauty': 'Làm đẹp & Spa',
              'Education': 'Giáo dục & Khóa học',
              'Landing Page': 'Công nghệ & Landing Page'
            };
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-[var(--peri)] text-white shadow-md shadow-[var(--peri)]/30 font-semibold'
                    : 'bg-white/5 text-[var(--ink-2)] hover:bg-white/10 hover:text-white border border-[var(--line)]'
                }`}
              >
                {labelMap[cat] || cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count & Promo Gifts Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono text-[var(--ink-3)] pt-2 border-t border-[var(--line)]">
        <span>Hiển thị {filteredTemplates.length} mẫu giao diện chuẩn SEO</span>
        <div className="flex items-center gap-2 text-[var(--accent-mint)]">
          <Gift className="w-3.5 h-3.5" />
          <span>Tất cả mẫu đều tặng Tên miền .com + Hosting SSD 1 năm</span>
        </div>
      </div>

      {/* Grid of Templates */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredTemplates.map((item) => {
          const isInteractive = [
            'maison-vell',
            'offcut',
            'offcut-atelier',
            'virtual-fit',
            'spin-product',
            'try-the-look'
          ].includes(item.demoType);

          return (
            <div
              key={item.id}
              className="glass-card rounded-3xl overflow-hidden border border-[var(--line)] flex flex-col group transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--peri-2)]/60 hover:shadow-[0_16px_40px_rgba(111,120,255,0.22)]"
            >
              {/* Scaled Live Web Screen Preview with Badges */}
              <div className="relative aspect-[16/10] overflow-hidden bg-black/50">
                <MiniLiveWebScreen
                  demoUrl={item.demoUrl}
                  fallbackImage={item.previewImage}
                  title={item.name}
                  is360Video={item.demoType === 'spin-product' && !item.demoUrl}
                />

                {/* Badges */}
                <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5 z-10">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-[#0d0830]/90 text-[var(--ink)] backdrop-blur-md border border-white/15">
                    {item.category}
                  </span>
                  {item.badgeText && (
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[var(--peri)]/90 text-white backdrop-blur-md shadow-sm">
                      {item.badgeText}
                    </span>
                  )}
                  {isInteractive && (
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-gradient-to-r from-emerald-500/90 to-teal-500/90 text-white backdrop-blur-md shadow-sm flex items-center gap-1">
                      <Sparkles className="w-2.5 h-2.5 text-white" />
                      <span>3D Live</span>
                    </span>
                  )}
                </div>

                {/* Subtle Interactive Pill */}
                {isInteractive && (
                  <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-[9px] font-mono text-[var(--accent-mint)] border border-white/10 z-10 opacity-90 group-hover:opacity-100">
                    ✦ Tương tác trực tiếp
                  </div>
                )}

                {/* Hover overlay with action buttons */}
                <div className="absolute inset-0 bg-[#0d0830]/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-3 backdrop-blur-sm z-20">
                  <button
                    onClick={() => openLiveDemo(item)}
                    className="px-3.5 py-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-white text-xs font-semibold border border-white/30 transition-all flex items-center gap-1.5 shadow-lg"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Trải nghiệm 3D</span>
                  </button>
                  <button
                    onClick={() => openCheckout(item, 'purchase')}
                    className="px-3.5 py-1.5 rounded-lg bg-[var(--peri)] hover:bg-[var(--peri-2)] text-white text-xs font-semibold shadow-lg shadow-[var(--peri)]/40 transition-all"
                  >
                    <span>Chọn mẫu</span>
                  </button>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 flex flex-col justify-between flex-1 space-y-3">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-medium text-white group-hover:text-[var(--peri-2)] transition-colors truncate">
                      {item.name}
                    </h3>
                    <div className="flex items-center gap-1 text-[11px] text-amber-300">
                      <Star className="w-3 h-3 fill-amber-300" />
                      <span className="font-mono">{item.rating}</span>
                    </div>
                  </div>
                  <p className="text-[11px] text-[var(--ink-2)] line-clamp-2 mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Main Feature Highlights */}
                <div className="space-y-1 pt-1 text-[11px] font-mono text-[var(--ink-3)]">
                  <div className="flex items-center gap-1 truncate text-[var(--accent-mint)]">
                    <Check className="w-3 h-3 shrink-0" />
                    <span className="truncate">Tặng Tên miền .com + Hosting SSD</span>
                  </div>
                </div>

                {/* Pricing & 2 Buttons: Xem chi tiết & Chọn mẫu này */}
                <div className="pt-3 border-t border-[var(--line)] flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-[var(--ink-3)] uppercase block">
                      Giá trọn gói
                    </span>
                    <span className="text-sm font-mono font-semibold text-[var(--accent-mint)]">
                      {formatPrice(item.priceVND, item.purchasePrice)}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <Link
                      href={`/website/${item.id}`}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-medium text-[var(--ink-2)] hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                    >
                      Chi tiết
                    </Link>

                    <button
                      onClick={() => openCheckout(item, 'purchase')}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[var(--peri)] hover:bg-[var(--peri-2)] text-white shadow-sm transition-colors"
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

      {/* Bottom Custom Project Callout */}
      <div className="p-8 rounded-3xl glass-surface border border-[var(--line-strong)] flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
        <div>
          <span className="text-xs font-mono text-[var(--accent-mint)] block mb-1">
            CHƯA TÌM THẤY MẪU PHÙ HỢP?
          </span>
          <h3 className="text-2xl font-light text-white">
            Nhận tư vấn thiết kế giao diện độc quyền theo nhận diện thương hiệu.
          </h3>
          <p className="text-xs sm:text-sm text-[var(--ink-2)] mt-1">
            Đội ngũ thiết kế của THWEBSHOP sẽ phác thảo layout UI/UX riêng và tích hợp tính năng đặc thù cho doanh nghiệp của bạn.
          </p>
        </div>

        <button
          onClick={openConsultation}
          className="btn-primary shrink-0 !h-12 !px-6"
        >
          <Sparkles className="w-4 h-4 text-[var(--accent-mint)]" />
          <span>Nhận Tư Vấn Thiết Kế Riêng</span>
        </button>
      </div>
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={
      <div className="max-w-7xl mx-auto px-4 py-20 text-center text-sm font-mono text-[var(--ink-3)]">
        Đang tải kho mẫu giao diện THWEBSHOP...
      </div>
    }>
      <ExploreContent />
    </Suspense>
  );
}
