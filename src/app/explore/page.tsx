'use client';

import React, { useState, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { WebsiteCategory, WebsiteTemplate } from '@/lib/types';
import { 
  Search, Filter, Monitor, Star, ArrowUpRight, 
  Check, SlidersHorizontal, ArrowUpDown, Sparkles, CheckCircle2, 
  Gift, Phone, Eye, ShoppingBag, ShieldCheck, Zap, Globe, 
  Lock, Smartphone, Settings, QrCode, ArrowRight, X, ChevronDown, 
  Tag, Clock, RefreshCw
} from 'lucide-react';
import MiniLiveWebScreen from '@/components/MiniLiveWebScreen';

// Enhanced category list matching mrweb.vn
interface CategoryOption {
  key: string;
  name: string;
  group: WebsiteCategory | 'All';
  icon?: string;
}

const CATEGORY_OPTIONS: CategoryOption[] = [
  { key: 'All', name: 'Tất cả danh mục', group: 'All' },
  { key: 'Business', name: 'Doanh nghiệp & Công ty', group: 'Business' },
  { key: 'E-commerce', name: 'Thời trang & Bán lẻ', group: 'E-commerce' },
  { key: 'Real Estate', name: 'Bất động sản & Xây dựng', group: 'Real Estate' },
  { key: 'Beauty', name: 'Mỹ phẩm & Làm đẹp', group: 'Beauty' },
  { key: 'Restaurant', name: 'Thực phẩm & Nhà hàng', group: 'Restaurant' },
  { key: 'Interior', name: 'Nội thất & Gia dụng', group: 'Nội thất & Gia dụng' },
  { key: 'Technology', name: 'Công nghệ & Điện máy', group: 'Công nghệ & Điện máy' },
  { key: 'Hotel', name: 'Du lịch & Khách sạn', group: 'Hotel' },
  { key: 'Sport', name: 'Thể thao & Dịch vụ', group: 'Thể thao & Dịch vụ' },
  { key: 'Craft', name: 'Thủ công & Quà tặng', group: 'Thủ công & Quà tặng' },
  { key: 'Health', name: 'Sức khỏe & Yến sào', group: 'Sức khỏe & Yến sào' },
  { key: 'Education', name: 'Giáo dục & Khóa học', group: 'Education' },
  { key: 'Landing Page', name: 'Landing Page & Web App', group: 'Landing Page' },
];

function ExploreContent() {
  const { templates, openLiveDemo, openCheckout, openConsultation, formatPrice } = useApp();
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('cat') || 'All';
  const initialStatus = searchParams.get('status') || '';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [statusFilter, setStatusFilter] = useState<'all' | 'new' | 'sale' | '3d'>(
    initialStatus === '3d' ? '3d' : 'all'
  );
  const [templateTypeFilter, setTemplateTypeFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'newest' | 'price-low' | 'price-high' | 'rating'>('featured');
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const [typeDropdownOpen, setTypeDropdownOpen] = useState(false);
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);
  const [filterPanelOpen, setFilterPanelOpen] = useState(false);

  // Filter logic
  const filteredTemplates = useMemo(() => {
    return templates.filter((t) => {
      // Category filter
      if (selectedCategory !== 'All') {
        const catMatch = t.category.toLowerCase().includes(selectedCategory.toLowerCase());
        if (!catMatch) return false;
      }

      // Status filter
      if (statusFilter === 'new' && !t.isNew && !t.badgeText?.toLowerCase().includes('mới')) {
        return false;
      }
      if (statusFilter === 'sale' && !t.isSale && !t.discountPercent && !t.badgeText?.toLowerCase().includes('bán chạy')) {
        return false;
      }
      if (statusFilter === '3d') {
        const is3D = ['maison-vell', 'offcut', 'offcut-atelier', 'virtual-fit', 'spin-product', 'try-the-look', 'novu-london'].includes(t.demoType);
        if (!is3D) return false;
      }

      // Template type filter
      if (templateTypeFilter !== 'all') {
        if (templateTypeFilter === '3d') {
          const is3D = ['maison-vell', 'offcut', 'offcut-atelier', 'virtual-fit', 'spin-product', 'try-the-look', 'novu-london'].includes(t.demoType);
          if (!is3D) return false;
        } else if (t.templateType && !t.templateType.toLowerCase().includes(templateTypeFilter.toLowerCase())) {
          return false;
        }
      }

      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = t.name.toLowerCase().includes(query);
        const matchesDesc = t.description.toLowerCase().includes(query);
        const matchesTagline = t.tagline.toLowerCase().includes(query);
        const matchesSku = t.sku?.toLowerCase().includes(query);
        const matchesDomain = t.domainPreview?.toLowerCase().includes(query);
        const matchesCategory = t.category.toLowerCase().includes(query);
        const matchesTech = t.techStack.some((tech) => tech.toLowerCase().includes(query));
        if (!matchesName && !matchesDesc && !matchesTagline && !matchesSku && !matchesDomain && !matchesCategory && !matchesTech) {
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
      if (sortBy === 'newest') {
        return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      }
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [templates, selectedCategory, statusFilter, templateTypeFilter, searchQuery, sortBy]);

  const hasActiveFilters = selectedCategory !== 'All' || statusFilter !== 'all' || templateTypeFilter !== 'all' || searchQuery.trim() !== '';

  const clearAllFilters = () => {
    setSelectedCategory('All');
    setStatusFilter('all');
    setTemplateTypeFilter('all');
    setSearchQuery('');
    setSortBy('featured');
  };

  const selectedCategoryName = CATEGORY_OPTIONS.find((c) => c.key === selectedCategory)?.name || 'Tất cả danh mục';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
      {/* 1. HERO BREADCRUMB & BANNER (MRWEB.VN STYLE) */}
      <div className="space-y-4 max-w-4xl">
        <div className="flex items-center gap-2 text-xs font-mono text-[var(--ink-3)]">
          <Link href="/" className="hover:text-white transition-colors">
            Trang Chủ
          </Link>
          <span>/</span>
          <span className="text-[var(--accent-mint)]">Kho Mẫu Website</span>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/10 text-[var(--peri-2)]">
          <Sparkles className="w-3.5 h-3.5 text-[var(--accent-mint)]" />
          <span>KHO MẪU WEBSITE THIẾT KẾ SẴN CHUẨN SEO 2026</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-light tracking-tight text-white leading-tight">
          Chọn theo tiêu chí. <br />
          <span className="serif-italic text-[var(--peri-2)] font-normal">Ra mắt website trong 24 giờ.</span>
        </h1>

        <p className="text-sm sm:text-base text-[var(--ink-2)] font-light leading-relaxed max-w-2xl">
          Hơn 95+ mẫu website đa ngành nghề được thiết kế tỉ mỉ, tối ưu trải nghiệm người dùng UI/UX, tích hợp giỏ hàng và quét mã VietQR tự động. Giá chỉ từ <strong>750.000 đ</strong> trọn gói, tặng Tên miền .com + Hosting SSD NVMe 1 năm.
        </p>
      </div>

      {/* 2. STICKY FILTER BAR (CLONED FROM MRWEB.VN FilterSticky / FilterBar) */}
      <div className="sticky top-20 z-30 space-y-3 pt-2">
        <div className="p-3 sm:p-4 rounded-2xl glass-surface border border-white/15 shadow-2xl backdrop-blur-2xl flex flex-wrap items-center justify-between gap-3">
          {/* Left: Filter Buttons & Dropdowns */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Quick Status Chips */}
            <button
              onClick={() => setStatusFilter(statusFilter === 'all' ? 'all' : 'all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5 ${
                statusFilter === 'all'
                  ? 'bg-white text-black font-semibold shadow-md'
                  : 'bg-white/5 text-[var(--ink-2)] hover:text-white border border-white/10'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Tất cả</span>
            </button>

            <button
              onClick={() => setStatusFilter(statusFilter === 'new' ? 'all' : 'new')}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5 ${
                statusFilter === 'new'
                  ? 'bg-[var(--peri)] text-white font-semibold shadow-md shadow-[var(--peri)]/40'
                  : 'bg-white/5 text-[var(--ink-2)] hover:text-white border border-white/10'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Mẫu mới</span>
            </button>

            <button
              onClick={() => setStatusFilter(statusFilter === 'sale' ? 'all' : 'sale')}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5 ${
                statusFilter === 'sale'
                  ? 'bg-red-500 text-white font-semibold shadow-md'
                  : 'bg-white/5 text-[var(--ink-2)] hover:text-white border border-white/10'
              }`}
            >
              <Tag className="w-3.5 h-3.5 text-red-300" />
              <span>Khuyến mãi</span>
            </button>

            <button
              onClick={() => setStatusFilter(statusFilter === '3d' ? 'all' : '3d')}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5 ${
                statusFilter === '3d'
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold shadow-md'
                  : 'bg-white/5 text-[var(--ink-2)] hover:text-white border border-white/10'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
              <span>3D Live</span>
            </button>

            {/* Category Dropdown (MRWEB fDrop style) */}
            <div className="relative">
              <button
                onClick={() => {
                  setCategoryDropdownOpen(!categoryDropdownOpen);
                  setTypeDropdownOpen(false);
                  setSortDropdownOpen(false);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium border flex items-center gap-1.5 transition-all ${
                  selectedCategory !== 'All'
                    ? 'bg-[var(--peri)]/20 text-white border-[var(--peri)]/40'
                    : 'bg-white/5 text-[var(--ink-2)] hover:text-white border-white/10'
                }`}
              >
                <span>{selectedCategoryName}</span>
                <ChevronDown className="w-3 h-3 text-[var(--ink-3)]" />
              </button>

              {categoryDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 max-h-80 overflow-y-auto p-2 rounded-2xl glass-card border border-[var(--line-strong)] shadow-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  {CATEGORY_OPTIONS.map((cat) => (
                    <button
                      key={cat.key}
                      onClick={() => {
                        setSelectedCategory(cat.key);
                        setCategoryDropdownOpen(false);
                      }}
                      className={`w-full flex items-center justify-between p-2 rounded-xl text-xs text-left transition-colors ${
                        selectedCategory === cat.key
                          ? 'bg-[var(--peri)]/25 text-white font-semibold'
                          : 'text-[var(--ink-2)] hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <span>{cat.name}</span>
                      {selectedCategory === cat.key && <Check className="w-3.5 h-3.5 text-[var(--accent-mint)]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Template Type Dropdown (Multi Page / One Page / 3D) */}
            <div className="relative">
              <button
                onClick={() => {
                  setTypeDropdownOpen(!typeDropdownOpen);
                  setCategoryDropdownOpen(false);
                  setSortDropdownOpen(false);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium border flex items-center gap-1.5 transition-all ${
                  templateTypeFilter !== 'all'
                    ? 'bg-[var(--peri)]/20 text-white border-[var(--peri)]/40'
                    : 'bg-white/5 text-[var(--ink-2)] hover:text-white border-white/10'
                }`}
              >
                <span>
                  {templateTypeFilter === 'all'
                    ? 'Loại mẫu'
                    : templateTypeFilter === '3d'
                    ? '3D Lookbook'
                    : templateTypeFilter}
                </span>
                <ChevronDown className="w-3 h-3 text-[var(--ink-3)]" />
              </button>

              {typeDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 p-2 rounded-2xl glass-card border border-[var(--line-strong)] shadow-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  {[
                    { id: 'all', label: 'Tất cả loại mẫu' },
                    { id: 'Multi Page', label: 'Multi Page (Đa trang)' },
                    { id: 'One Page', label: 'One Page (Đơn trang)' },
                    { id: 'Landing Page', label: 'Landing Page chuyển đổi' },
                    { id: '3d', label: '3D Interactive Showcase' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => {
                        setTemplateTypeFilter(t.id);
                        setTypeDropdownOpen(false);
                      }}
                      className={`w-full flex items-center justify-between p-2 rounded-xl text-xs text-left transition-colors ${
                        templateTypeFilter === t.id
                          ? 'bg-[var(--peri)]/25 text-white font-semibold'
                          : 'text-[var(--ink-2)] hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <span>{t.label}</span>
                      {templateTypeFilter === t.id && <Check className="w-3.5 h-3.5 text-[var(--accent-mint)]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Clear filters button */}
            {hasActiveFilters && (
              <button
                onClick={clearAllFilters}
                className="px-2.5 py-1.5 rounded-xl text-xs text-red-400 hover:text-red-300 hover:bg-red-500/10 border border-red-500/20 flex items-center gap-1 transition-colors"
                title="Xóa tất cả bộ lọc"
              >
                <X className="w-3 h-3" />
                <span>Xóa lọc</span>
              </button>
            )}
          </div>

          {/* Right: Search Input & Sort Dropdown */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            {/* Search Input */}
            <div className="relative flex-1 md:w-64">
              <Search className="w-3.5 h-3.5 text-[var(--ink-3)] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Tìm mẫu, mã SKU, tên..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-[var(--ink-3)] focus:border-[var(--peri)] focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--ink-3)] hover:text-white"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setSortDropdownOpen(!sortDropdownOpen);
                  setCategoryDropdownOpen(false);
                  setTypeDropdownOpen(false);
                }}
                className="px-3 py-1.5 rounded-xl text-xs font-medium bg-white/5 border border-white/10 text-[var(--ink-2)] hover:text-white flex items-center gap-1.5 transition-all whitespace-nowrap"
              >
                <ArrowUpDown className="w-3 h-3 text-[var(--ink-3)]" />
                <span>
                  {sortBy === 'featured'
                    ? 'Nổi bật'
                    : sortBy === 'newest'
                    ? 'Mới nhất'
                    : sortBy === 'price-low'
                    ? 'Giá tăng dần'
                    : sortBy === 'price-high'
                    ? 'Giá giảm dần'
                    : 'Đánh giá cao'}
                </span>
                <ChevronDown className="w-3 h-3 text-[var(--ink-3)]" />
              </button>

              {sortDropdownOpen && (
                <div className="absolute top-full right-0 mt-2 w-44 p-2 rounded-2xl glass-card border border-[var(--line-strong)] shadow-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  {[
                    { id: 'featured', label: 'Nổi bật nhất' },
                    { id: 'newest', label: 'Mới nhất' },
                    { id: 'price-low', label: 'Giá: Thấp → Cao' },
                    { id: 'price-high', label: 'Giá: Cao → Thấp' },
                    { id: 'rating', label: 'Đánh giá cao nhất' },
                  ].map((s) => (
                    <button
                      key={s.id}
                      onClick={() => {
                        setSortBy(s.id as any);
                        setSortDropdownOpen(false);
                      }}
                      className={`w-full flex items-center justify-between p-2 rounded-xl text-xs text-left transition-colors ${
                        sortBy === s.id
                          ? 'bg-[var(--peri)]/25 text-white font-semibold'
                          : 'text-[var(--ink-2)] hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <span>{s.label}</span>
                      {sortBy === s.id && <Check className="w-3.5 h-3.5 text-[var(--accent-mint)]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Counter and Promotion Banner Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 px-2 text-xs font-mono text-[var(--ink-2)]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--accent-mint)] animate-pulse" />
            <span>
              Hiển thị <strong>{filteredTemplates.length}</strong> mẫu giao diện chuẩn SEO
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-[var(--accent-mint)] font-medium">
            <Gift className="w-3.5 h-3.5" />
            <span>Tất cả mẫu đều tặng Tên miền .com + Hosting SSD 1 năm + SSL Let's Encrypt</span>
          </div>
        </div>
      </div>

      {/* 3. TEMPLATE LISTING GRID (MRWEB.VN iScreen & Items BROWSER WINDOW STYLE) */}
      {filteredTemplates.length === 0 ? (
        <div className="p-16 rounded-3xl glass-surface border border-white/10 text-center space-y-4">
          <Search className="w-12 h-12 text-[var(--ink-3)] mx-auto opacity-50" />
          <h3 className="text-xl font-light text-white">Không tìm thấy mẫu phù hợp</h3>
          <p className="text-sm text-[var(--ink-2)] max-w-md mx-auto">
            Không có kết quả nào khớp với bộ lọc hoặc từ khóa tìm kiếm. Bạn hãy thử bỏ bớt bộ lọc hoặc liên hệ để chúng tôi thiết kế riêng theo yêu cầu.
          </p>
          <button
            onClick={clearAllFilters}
            className="btn-primary inline-flex items-center gap-2 text-xs"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Xóa tất cả bộ lọc</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTemplates.map((item) => {
            const isInteractive = [
              'maison-vell',
              'offcut',
              'offcut-atelier',
              'virtual-fit',
              'spin-product',
              'try-the-look',
              'novu-london',
            ].includes(item.demoType);

            const oldPrice = item.originalPriceVND || item.priceVND * 2;
            const displayDomain = item.domainPreview || `${item.slug}.mrweb.vn`;

            return (
              <article
                key={item.id}
                className="glass-card rounded-3xl overflow-hidden border border-white/10 flex flex-col group transition-all duration-300 hover:-translate-y-2 hover:border-[var(--peri-2)]/60 hover:shadow-[0_20px_45px_rgba(111,120,255,0.22)] bg-[#0d0830]/85"
              >
                {/* Browser Screen Mockup Window (mrweb.vn iScreen style) */}
                <div className="relative overflow-hidden bg-black/60 border-b border-white/10">
                  {/* Browser Bar (sBar) with macOS Dots and Domain Name */}
                  <div className="h-7 px-3 bg-[#130b42] border-b border-white/10 flex items-center justify-between z-20 relative select-none">
                    {/* 3 macOS Window Dots (sDots) */}
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-red-400/90" />
                      <span className="w-2 h-2 rounded-full bg-amber-400/90" />
                      <span className="w-2 h-2 rounded-full bg-emerald-400/90" />
                    </div>

                    {/* Domain Pill (sUrl) */}
                    <div className="px-2 py-0.5 rounded bg-black/40 border border-white/10 flex items-center gap-1 text-[9px] font-mono text-[var(--ink-2)] truncate max-w-[180px]">
                      <Lock className="w-2.5 h-2.5 text-[var(--accent-mint)] shrink-0" />
                      <span className="truncate">{displayDomain}</span>
                    </div>

                    {/* Template Type indicator */}
                    <span className="text-[9px] font-mono text-[var(--ink-3)] uppercase">
                      {isInteractive ? '3D' : 'WEB'}
                    </span>
                  </div>

                  {/* Screen Body (sBody) containing MiniLiveWebScreen */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <MiniLiveWebScreen
                      demoUrl={item.demoUrl}
                      fallbackImage={item.previewImage}
                      title={item.name}
                      is360Video={item.demoType === 'spin-product' && !item.demoUrl}
                    />

                    {/* Badges on Screen (SKU, Category, 3D) */}
                    <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5 z-10">
                      {item.sku && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-black/80 text-white backdrop-blur-md border border-white/15">
                          {item.sku}
                        </span>
                      )}

                      <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-[#0d0830]/90 text-[var(--ink)] backdrop-blur-md border border-white/15">
                        {item.category}
                      </span>

                      {item.badgeText && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[var(--peri)] text-white backdrop-blur-md shadow-sm font-semibold">
                          {item.badgeText}
                        </span>
                      )}

                      {isInteractive && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-gradient-to-r from-emerald-500/90 to-teal-500/90 text-white backdrop-blur-md shadow-sm flex items-center gap-1 font-semibold">
                          <Sparkles className="w-2.5 h-2.5 text-white" />
                          <span>3D Live</span>
                        </span>
                      )}
                    </div>

                    {/* Subtle Interactive Pill */}
                    {isInteractive && (
                      <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-md text-[9px] font-mono text-[var(--accent-mint)] border border-white/15 z-10 opacity-90 group-hover:opacity-100">
                        ✦ Tương tác trực tiếp
                      </div>
                    )}

                    {/* Hover Overlay with Action Buttons (Eye icon & Dùng mẫu này) */}
                    <div className="absolute inset-0 bg-[#0d0830]/85 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2.5 p-3 backdrop-blur-sm z-20">
                      <button
                        onClick={() => openLiveDemo(item)}
                        className="px-3.5 py-2 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-semibold border border-white/30 transition-all flex items-center gap-1.5 shadow-xl hover:scale-105"
                        title="Xem thử giao diện trực tiếp"
                      >
                        <Eye className="w-4 h-4" />
                        <span>Xem Demo</span>
                      </button>
                      <button
                        onClick={() => openCheckout(item, 'purchase')}
                        className="px-4 py-2 rounded-xl bg-[var(--peri)] hover:bg-[var(--peri-2)] text-white text-xs font-semibold shadow-xl shadow-[var(--peri)]/40 transition-all hover:scale-105 flex items-center gap-1.5"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Dùng mẫu</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Card Info Body (mrweb.vn iText & iHead style) */}
                <div className="p-4 flex flex-col justify-between flex-1 space-y-3.5">
                  <div className="space-y-1.5">
                    {/* Header line with SKU, Dot, Category & Sale tag */}
                    <div className="flex items-center justify-between text-[11px] font-mono text-[var(--ink-3)]">
                      <div className="flex items-center gap-1.5 truncate">
                        <span className="font-semibold text-white">{item.sku || `#${item.id.slice(-3)}`}</span>
                        <span>•</span>
                        <span className="text-[var(--peri-2)] truncate">{item.category}</span>
                      </div>
                      <div className="flex items-center gap-1 text-amber-300 shrink-0">
                        <Star className="w-3 h-3 fill-amber-300" />
                        <span>{item.rating}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <Link href={`/website/${item.id}`} className="block group-hover:text-[var(--peri-2)] transition-colors">
                      <h3 className="text-sm font-semibold text-white line-clamp-1">
                        {item.name}
                      </h3>
                    </Link>

                    {/* Tagline / Description */}
                    <p className="text-[11px] text-[var(--ink-2)] line-clamp-2 leading-relaxed">
                      {item.tagline}
                    </p>
                  </div>

                  {/* Card Footer (mrweb.vn iFoot with iPrices & iBtns) */}
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                    {/* Prices */}
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-base font-bold text-[var(--accent-mint)]">
                          {formatPrice(item.priceVND)}
                        </span>
                        {item.originalPriceVND && (
                          <span className="text-[11px] font-mono text-[var(--ink-3)] line-through">
                            {formatPrice(oldPrice)}
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] font-mono text-[var(--ink-3)]">
                        Hoặc thuê <strong>${item.rentalPriceMonthly}</strong>/tháng
                      </div>
                    </div>

                    {/* Quick Action Buttons */}
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => openLiveDemo(item)}
                        className="p-2 rounded-xl bg-white/5 hover:bg-white/15 text-[var(--ink-2)] hover:text-white border border-white/10 transition-colors"
                        title="Xem thử demo"
                        aria-label="Xem thử demo"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => openCheckout(item, 'purchase')}
                        className="px-3 py-1.5 rounded-xl bg-[var(--peri)] hover:bg-[var(--peri-2)] text-white text-xs font-semibold shadow-md shadow-[var(--peri)]/30 transition-all hover:scale-105"
                      >
                        Chọn mẫu
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* 4. SECTION: VÌ SAO CHỌN GIAO DIỆN MR WEB & NECTARLINE (CLONED FROM MRWEB.VN) */}
      <section id="benefits" className="pt-10 border-t border-white/10 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="chip-base text-[var(--accent-mint)]">
            VÌ SAO CHỌN MR WEB &amp; NECTARLINE
          </div>
          <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-white">
            Lợi ích khi chọn giao diện thiết kế sẵn
          </h2>
          <p className="text-sm text-[var(--ink-2)] leading-relaxed">
            Tiết kiệm tới 80% thời gian và chi phí so với lập trình từ đầu, đồng thời sở hữu website với công nghệ hiện đại nhất.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: Zap,
              title: 'Ra mắt siêu tốc (24h - 48h)',
              desc: 'Giao diện đã được lập trình sẵn sàng 100%. Đội ngũ kỹ thuật hỗ trợ thay logo, màu sắc, sản phẩm và kích hoạt chạy ngay.',
              badge: '24 Giờ'
            },
            {
              icon: Search,
              title: 'Chuẩn SEO Google sẵn sàng',
              desc: 'Cấu trúc thẻ Heading, Meta, Schema Rich Snippet và tốc độ tải trang đạt 95+ điểm trên Google PageSpeed Insights.',
              badge: 'PageSpeed 95+'
            },
            {
              icon: Lock,
              title: 'Bảo mật HTTPS & SSL trọn đời',
              desc: 'Cài đặt chứng chỉ SSL Let\'s Encrypt miễn phí trọn đời, hệ thống tường lửa Cloudflare chống DDoS và sao lưu dữ liệu hàng tuần.',
              badge: 'SSL Miễn Phí'
            },
            {
              icon: Settings,
              title: 'Tự quản trị cực kỳ dễ dàng',
              desc: 'Trang quản trị tiếng Việt trực quan, kéo thả tiện lợi. Bạn có thể tự thay đổi bài viết, sản phẩm, giá bán mà không cần biết code.',
              badge: 'Tiếng Việt 100%'
            },
            {
              icon: Smartphone,
              title: 'Đẹp hoàn hảo trên mọi thiết bị',
              desc: 'Thiết kế chuẩn Responsive Mobile-First, tự động co giãn sắc nét trên iPhone, iPad, Android và màn hình máy tính 4K.',
              badge: 'Mobile First'
            },
            {
              icon: QrCode,
              title: 'Tích hợp VietQR tự động',
              desc: 'Khách hàng quét mã VietQR ngân hàng hoặc MoMo nhận tiền tức thì, hệ thống tự động xác nhận đơn hàng không cần đối soát tay.',
              badge: 'VietQR Auto'
            }
          ].map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-3xl glass-card border border-white/10 flex flex-col justify-between space-y-4 hover:border-[var(--peri-2)]/60 transition-all hover:-translate-y-1.5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[var(--accent-mint)]">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono text-[var(--peri-2)] px-2 py-0.5 rounded bg-white/5 border border-white/10">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-white">{item.title}</h3>
                  <p className="text-xs text-[var(--ink-2)] leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. SECTION: QUY TRÌNH TỪ GIAO DIỆN CÓ SẴN ĐẾN WEBSITE (CLONED FROM MRWEB.VN) */}
      <section id="process" className="p-8 sm:p-12 rounded-3xl glass-surface border border-white/15 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="chip-base text-[var(--peri-2)]">
            QUY TRÌNH TRIỂN KHAI
          </div>
          <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-white">
            Từ giao diện có sẵn đến website của bạn
          </h2>
          <p className="text-sm text-[var(--ink-2)] leading-relaxed">
            Quy trình 4 bước đơn giản, rõ ràng, bàn giao trọn gói không phát sinh chi phí ẩn.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              step: '01',
              title: 'Chọn Giao Diện',
              desc: 'Duyệt kho 95+ mẫu website theo ngành nghề, xem trước trải nghiệm demo trực tiếp trên máy tính và điện thoại.'
            },
            {
              step: '02',
              title: 'Cung Cấp Nội Dung',
              desc: 'Gửi logo, thông tin thương hiệu, danh mục sản phẩm và bảng giá. Đội ngũ kỹ thuật hỗ trợ nhập liệu ban đầu miễn phí.'
            },
            {
              step: '03',
              title: 'Đấu Nối Tên Miền',
              desc: 'Cấu hình tên miền .com, khởi tạo hosting SSD NVMe tốc độ cao và cài đặt bảo mật SSL Let\'s Encrypt.'
            },
            {
              step: '04',
              title: 'Bàn Giao & Hướng Dẫn',
              desc: 'Bàn giao tài khoản quản trị website, video hướng dẫn 1-1 và hỗ trợ kỹ thuật bảo hành trọn đời.'
            }
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl glass-card border border-white/10 space-y-3 relative overflow-hidden group hover:border-[var(--peri-2)] transition-colors"
            >
              <span className="text-3xl font-mono font-bold text-[var(--peri-2)]/40 group-hover:text-[var(--peri-2)] transition-colors">
                {item.step}
              </span>
              <h3 className="text-base font-semibold text-white">{item.title}</h3>
              <p className="text-xs text-[var(--ink-2)] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. CALL TO ACTION BANNER */}
      <section className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-purple-900/40 via-indigo-900/40 to-blue-900/40 border border-white/20 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl text-center md:text-left">
          <h3 className="text-2xl sm:text-3xl font-light text-white">
            Chưa tìm thấy mẫu phù hợp với ý tưởng của bạn?
          </h3>
          <p className="text-sm text-[var(--ink-2)] leading-relaxed">
            Chúng tôi nhận thiết kế website độc quyền theo yêu cầu, tùy biến tính năng và phong cách riêng biệt. Liên hệ tư vấn miễn phí ngay hôm nay.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="tel:0981427229"
            className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/20 transition-all flex items-center gap-2"
          >
            <Phone className="w-4 h-4 text-emerald-400" />
            <span>Hotline: 0981.427.229</span>
          </a>

          <button
            onClick={openConsultation}
            className="px-6 py-3 rounded-xl bg-[var(--peri)] hover:bg-[var(--peri-2)] text-white text-xs font-semibold shadow-xl shadow-[var(--peri)]/40 transition-all hover:scale-105 flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-[var(--accent-mint)]" />
            <span>Nhận Báo Giá Miễn Phí</span>
          </button>
        </div>
      </section>
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={<div className="p-20 text-center text-white">Đang tải kho giao diện...</div>}>
      <ExploreContent />
    </Suspense>
  );
}
