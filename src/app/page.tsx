'use client';

import React, { useState, useMemo, useEffect, useRef, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { 
  Sparkles, Tag, ChevronDown, ArrowUpDown, Eye, 
  Lock, Check, ArrowRight, RotateCcw, ShieldCheck, 
  Zap, Clock, Phone, Gift, HelpCircle, CheckCircle2, 
  Smartphone, ShoppingBag, Search, Star, Filter, X,
  SlidersHorizontal
} from 'lucide-react';
import MiniLiveWebScreen from '@/components/MiniLiveWebScreen';
import ScrollReveal from '@/components/ScrollReveal';

// Exact categories matching mrweb.vn
const CATEGORIES = [
  { key: 'All', name: 'Tất cả danh mục' },
  { key: 'Thủ công', name: 'Thủ công - Mỹ nghệ - Quà tặng' },
  { key: 'Công nghệ', name: 'Công nghệ - Kỹ thuật số' },
  { key: 'Đồ gia dụng', name: 'Đồ gia dụng - Sinh hoạt' },
  { key: 'Nội thất', name: 'Nội thất - Trang trí' },
  { key: 'Bất động sản', name: 'Bất động sản - Xây dựng' },
  { key: 'Ô tô', name: 'Ô tô - Xe máy' },
  { key: 'Thực phẩm', name: 'Thực phẩm - Nhà hàng' },
  { key: 'Thể thao', name: 'Thể thao - Dịch vụ' },
  { key: 'Sức khỏe', name: 'Sức khoẻ & Nhà thuốc' },
  { key: 'Thời trang', name: 'Thời trang - Phụ kiện' },
  { key: '3D Live', name: 'Mẫu 3D Runway Interactive' },
];

const CATEGORY_MAP: Record<string, string[]> = {
  'Thủ công': ['thủ công', 'mỹ nghệ', 'quà tặng', 'gốm', 'terra', 'craft'],
  'Công nghệ': ['công nghệ', 'kỹ thuật số', 'pc', 'music', 'gaming', 'tech'],
  'Đồ gia dụng': ['đồ gia dụng', 'sinh hoạt', 'home', 'cookware', 'kitchen'],
  'Nội thất': ['nội thất', 'trang trí', 'bed', 'interior', 'living'],
  'Bất động sản': ['bất động sản', 'xây dựng', 'arch', 'real estate'],
  'Ô tô': ['ô tô', 'xe máy', 'thuexevip', 'xe'],
  'Thực phẩm': ['thực phẩm', 'nhà hàng', 'coffee', 'cafe', 'f&b'],
  'Thể thao': ['thể thao', 'dịch vụ', 'sport', 'gym'],
  'Sức khỏe': ['sức khoẻ', 'nhà thuốc', 'yến sào', 'nest', 'health'],
  'Thời trang': ['thời trang', 'phụ kiện', 'clothing', 'fashion', 'runway', 'lookbook', 'fit'],
};

const PRICE_PRESETS = [
  { label: 'Tất cả mức giá', min: 0, max: Infinity },
  { label: 'Dưới 1 triệu', min: 0, max: 1000000 },
  { label: '1 – 1,5 triệu', min: 1000000, max: 1500000 },
  { label: '1,5 – 2 triệu', min: 1500000, max: 2000000 },
  { label: 'Trên 2 triệu', min: 2000000, max: Infinity },
];

const TEMPLATE_TYPES = [
  { key: 'all', label: 'Tất cả loại mẫu' },
  { key: 'Multi Page', label: 'Multi Page (Đa trang chuẩn SEO)' },
  { key: 'One Page', label: 'One Page (Landing Page chuyển đổi)' },
  { key: '3d', label: '3D Live Runway (Tương tác vật lý)' },
];

function HomeContent() {
  const { templates, openLiveDemo, openConsultation, formatPrice } = useApp();
  const searchParams = useSearchParams();
  const initialStatus = searchParams.get('status') || '';

  // Filter states
  const [isNewFilter, setIsNewFilter] = useState(false);
  const [isSaleFilter, setIsSaleFilter] = useState(false);
  const [is3DFilter, setIs3DFilter] = useState(initialStatus === '3d');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedPricePreset, setSelectedPricePreset] = useState<number>(0);
  const [priceMinInput, setPriceMinInput] = useState<string>('');
  const [priceMaxInput, setPriceMaxInput] = useState<string>('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest'>('featured');

  // Dropdown toggles & UI states
  const [catOpen, setCatOpen] = useState(false);
  const [priceOpen, setPriceOpen] = useState(false);
  const [typeOpen, setTypeOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [visibleCount, setVisibleCount] = useState<number>(12);

  // Direct DOM ref for zero-lag title morph without React re-renders
  const heroTitleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const y = window.scrollY;
          if (heroTitleRef.current) {
            const opacity = Math.max(0, 1 - y / 90);
            const translateY = Math.min(y * 0.4, 32);
            const scale = Math.max(0.88, 1 - y * 0.0014);
            heroTitleRef.current.style.opacity = String(opacity);
            heroTitleRef.current.style.transform = `translate3d(0, -${translateY}px, 0) scale(${scale})`;
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Compute category item counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: templates.length };
    for (const cat of CATEGORIES) {
      if (cat.key === 'All') continue;
      counts[cat.key] = templates.filter((t) => {
        if (cat.key === '3D Live') {
          return ['maison-vell', 'offcut', 'offcut-atelier', 'virtual-fit', 'spin-product', 'try-the-look', 'novu-london'].includes(t.demoType);
        }
        const keywords = CATEGORY_MAP[cat.key] || [cat.key.toLowerCase()];
        return keywords.some(k => 
          t.category.toLowerCase().includes(k) || 
          t.name.toLowerCase().includes(k) ||
          t.tagline.toLowerCase().includes(k)
        );
      }).length;
    }
    return counts;
  }, [templates]);

  // Compute price preset counts
  const pricePresetCounts = useMemo(() => {
    return PRICE_PRESETS.map((preset) => {
      if (preset.max === Infinity && preset.min === 0) return templates.length;
      return templates.filter((t) => t.priceVND >= preset.min && t.priceVND <= preset.max).length;
    });
  }, [templates]);

  // Filter logic
  const filteredTemplates = useMemo(() => {
    return templates.filter((t) => {
      // 1. Mới filter
      if (isNewFilter && !t.isNew && !t.badgeText?.toLowerCase().includes('mới')) {
        return false;
      }
      // 2. Khuyến mãi filter
      if (isSaleFilter && !t.isSale && !t.discountPercent && !t.originalPriceVND) {
        return false;
      }
      // 3. 3D Live filter
      if (is3DFilter) {
        const is3D = ['maison-vell', 'offcut', 'offcut-atelier', 'virtual-fit', 'spin-product', 'try-the-look', 'novu-london'].includes(t.demoType);
        if (!is3D) return false;
      }

      // 4. Category filter
      if (selectedCategory !== 'All') {
        if (selectedCategory === '3D Live') {
          const is3D = ['maison-vell', 'offcut', 'offcut-atelier', 'virtual-fit', 'spin-product', 'try-the-look', 'novu-london'].includes(t.demoType);
          if (!is3D) return false;
        } else {
          const keywords = CATEGORY_MAP[selectedCategory] || [selectedCategory.toLowerCase()];
          const catMatch = keywords.some(k => 
            t.category.toLowerCase().includes(k) || 
            t.name.toLowerCase().includes(k) ||
            t.tagline.toLowerCase().includes(k)
          );
          if (!catMatch) return false;
        }
      }

      // 5. Price filter
      const minVal = priceMinInput ? parseFloat(priceMinInput) * 1000000 : PRICE_PRESETS[selectedPricePreset].min;
      const maxVal = priceMaxInput ? parseFloat(priceMaxInput) * 1000000 : PRICE_PRESETS[selectedPricePreset].max;
      if (t.priceVND < minVal || t.priceVND > maxVal) {
        return false;
      }

      // 6. Type filter
      if (selectedType !== 'all') {
        if (selectedType === '3d') {
          const is3D = ['maison-vell', 'offcut', 'offcut-atelier', 'virtual-fit', 'spin-product', 'try-the-look', 'novu-london'].includes(t.demoType);
          if (!is3D) return false;
        } else if (t.templateType && !t.templateType.toLowerCase().includes(selectedType.toLowerCase())) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceVND - b.priceVND;
      if (sortBy === 'price-desc') return b.priceVND - a.priceVND;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [
    templates, isNewFilter, isSaleFilter, is3DFilter,
    selectedCategory, selectedPricePreset, priceMinInput, priceMaxInput,
    selectedType, sortBy
  ]);

  const selectedCategoryLabel = CATEGORIES.find((c) => c.key === selectedCategory)?.name || 'Danh mục';
  const selectedTypeLabel = TEMPLATE_TYPES.find((t) => t.key === selectedType)?.label || 'Loại mẫu';

  const activeFiltersCount = (isNewFilter ? 1 : 0) + (isSaleFilter ? 1 : 0) + (selectedCategory !== 'All' ? 1 : 0) + (selectedPricePreset !== 0 || priceMinInput || priceMaxInput ? 1 : 0) + (selectedType !== 'all' ? 1 : 0);

  return (
    <div className="min-h-screen text-white pb-24 font-sans select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pt-4 sm:pt-6">
        
        {/* ========================================================
            TEMPLATE CATALOG SCOPE (Filter Bar is sticky ONLY within this section,
            preventing any overlap on Benefits, Process, or FAQs as shown in the video bug)
            ======================================================== */}
        <section className="space-y-8 relative">
          {/* 1. THEME CAT HERO (MẪU WEBSITE & CHỌN THEO TIÊU CHÍ) */}
          <div className="space-y-1">
            <h1 
              ref={heroTitleRef}
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight font-sans transition-transform duration-75 origin-top-left"
            >
              Mẫu Website
            </h1>
            <p className="text-sm sm:text-base font-bold text-slate-300 pt-3">
              Chọn theo tiêu chí
            </p>
          </div>

          {/* 2. STICKY FILTER BAR (Pinned beneath navbar only while browsing templates) */}
          <div className="FilterSticky sticky top-14 sm:top-16 z-30 -mx-4 px-4 sm:-mx-8 sm:px-8 py-3 bg-[#08041a]/95 border-y border-white/10 shadow-xl shadow-black/50 transition-all">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            
            {/* Mobile Filter Drawer Button */}
            <button
              onClick={() => setMobileDrawerOpen(true)}
              className="lg:hidden px-4 py-2.5 rounded-lg text-xs font-semibold border border-white/15 bg-white/5 hover:bg-white/10 text-slate-200 flex items-center gap-2 backdrop-blur-md"
            >
              <Filter className="w-3.5 h-3.5 text-lime-400" />
              <span>Bộ lọc</span>
              {activeFiltersCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-[#84cc16] text-slate-950 text-[10px] font-bold flex items-center justify-center">
                  {activeFiltersCount}
                </span>
              )}
            </button>

            {/* 1. Mẫu mới */}
            <button
              onClick={() => setIsNewFilter(!isNewFilter)}
              className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border flex items-center gap-2 transition-all ${
                isNewFilter
                  ? 'bg-[#84cc16] text-slate-950 border-[#84cc16] shadow-md shadow-lime-500/25 font-bold'
                  : 'bg-white/5 border-white/15 text-slate-200 hover:bg-white/10 hover:border-white/30 backdrop-blur-md'
              }`}
            >
              <Sparkles className={`w-3.5 h-3.5 ${isNewFilter ? 'text-slate-950' : 'text-amber-400'}`} />
              <span>Mẫu mới</span>
            </button>

            {/* 2. Khuyến mãi */}
            <button
              onClick={() => setIsSaleFilter(!isSaleFilter)}
              className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border flex items-center gap-2 transition-all ${
                isSaleFilter
                  ? 'bg-[#84cc16] text-slate-950 border-[#84cc16] shadow-md shadow-lime-500/25 font-bold'
                  : 'bg-white/5 border-white/15 text-slate-200 hover:bg-white/10 hover:border-white/30 backdrop-blur-md'
              }`}
            >
              <Tag className={`w-3.5 h-3.5 ${isSaleFilter ? 'text-slate-950' : 'text-red-400'}`} />
              <span>Khuyến mãi</span>
            </button>

            {/* 3. Danh mục ˅ */}
            <div className="relative hidden sm:block">
              <div className="flex items-center">
                <button
                  onClick={() => {
                    setCatOpen(!catOpen);
                    setPriceOpen(false);
                    setTypeOpen(false);
                    setSortOpen(false);
                  }}
                  className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border flex items-center gap-2 transition-all ${
                    selectedCategory !== 'All'
                      ? 'bg-[#84cc16] text-slate-950 border-[#84cc16] font-bold shadow-md shadow-lime-500/25'
                      : 'bg-white/5 border-white/15 text-slate-200 hover:bg-white/10 hover:border-white/30 backdrop-blur-md'
                  }`}
                >
                  <span>{selectedCategory === 'All' ? 'Danh mục' : selectedCategoryLabel}</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${catOpen ? 'rotate-180' : ''}`} />
                </button>
                {selectedCategory !== 'All' && (
                  <button
                    onClick={() => setSelectedCategory('All')}
                    title="Bỏ lọc danh mục"
                    className="ml-1 w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center text-xs"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Dropdown Menu Danh Mục */}
              {catOpen && (
                <div className="absolute top-full left-0 mt-2 w-80 max-h-84 overflow-y-auto bg-[#140b38]/95 backdrop-blur-2xl text-white rounded-xl shadow-2xl border border-white/20 p-2 z-50 animate-in fade-in duration-150">
                  {CATEGORIES.map((cat) => {
                    const count = categoryCounts[cat.key] || 0;
                    const isSelected = selectedCategory === cat.key;
                    return (
                      <button
                        key={cat.key}
                        onClick={() => {
                          setSelectedCategory(cat.key);
                          setCatOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs sm:text-sm text-left transition-colors ${
                          isSelected ? 'bg-white/15 font-bold text-white' : 'hover:bg-white/5 text-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                            isSelected ? 'border-lime-400 bg-[#84cc16]' : 'border-slate-500'
                          }`}>
                            {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-slate-950" />}
                          </span>
                          <span>{cat.name}</span>
                        </div>
                        <span className="text-xs text-slate-400 font-mono">{count}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 4. Mức giá ˅ */}
            <div className="relative hidden sm:block">
              <div className="flex items-center">
                <button
                  onClick={() => {
                    setPriceOpen(!priceOpen);
                    setCatOpen(false);
                    setTypeOpen(false);
                    setSortOpen(false);
                  }}
                  className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border flex items-center gap-2 transition-all ${
                    selectedPricePreset !== 0 || priceMinInput || priceMaxInput
                      ? 'bg-[#84cc16] text-slate-950 border-[#84cc16] font-bold shadow-md shadow-lime-500/25'
                      : 'bg-white/5 border-white/15 text-slate-200 hover:bg-white/10 hover:border-white/30 backdrop-blur-md'
                  }`}
                >
                  <span>Mức giá</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${priceOpen ? 'rotate-180' : ''}`} />
                </button>
                {(selectedPricePreset !== 0 || priceMinInput || priceMaxInput) && (
                  <button
                    onClick={() => {
                      setSelectedPricePreset(0);
                      setPriceMinInput('');
                      setPriceMaxInput('');
                    }}
                    title="Bỏ lọc giá"
                    className="ml-1 w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center text-xs"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Dropdown Menu Mức Giá */}
              {priceOpen && (
                <div className="absolute top-full left-0 mt-2 w-80 bg-[#140b38]/95 backdrop-blur-2xl text-white rounded-xl shadow-2xl border border-white/20 p-4 z-50 animate-in fade-in duration-150 space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                      <span>Giá thấp nhất</span>
                      <span>Giá cao nhất</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="relative flex-1">
                        <input
                          type="number"
                          placeholder="Từ"
                          value={priceMinInput}
                          onChange={(e) => setPriceMinInput(e.target.value)}
                          className="w-full pl-3 pr-10 py-1.5 rounded-lg bg-black/40 border border-white/20 text-xs text-white focus:outline-none focus:border-lime-400"
                        />
                        <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-slate-400">triệu</span>
                      </div>
                      <span className="text-slate-400 text-xs">→</span>
                      <div className="relative flex-1">
                        <input
                          type="number"
                          placeholder="Đến"
                          value={priceMaxInput}
                          onChange={(e) => setPriceMaxInput(e.target.value)}
                          className="w-full pl-3 pr-10 py-1.5 rounded-lg bg-black/40 border border-white/20 text-xs text-white focus:outline-none focus:border-lime-400"
                        />
                        <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-slate-400">triệu</span>
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-400">Đơn vị: triệu đồng. Ví dụ 1.5 triệu.</p>
                  </div>

                  <div className="space-y-1 pt-2 border-t border-white/10">
                    <span className="text-xs font-bold text-slate-200 block mb-2">Khoảng giá có sẵn</span>
                    {PRICE_PRESETS.map((preset, idx) => {
                      const isSelected = selectedPricePreset === idx && !priceMinInput && !priceMaxInput;
                      const count = pricePresetCounts[idx] || 0;
                      return (
                        <button
                          key={preset.label}
                          onClick={() => {
                            setSelectedPricePreset(idx);
                            setPriceMinInput('');
                            setPriceMaxInput('');
                            setPriceOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs text-left transition-colors ${
                            isSelected ? 'bg-white/15 font-bold text-white' : 'hover:bg-white/5 text-slate-300'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                              isSelected ? 'border-lime-400 bg-[#84cc16]' : 'border-slate-500'
                            }`}>
                              {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-slate-950" />}
                            </span>
                            <span>{preset.label}</span>
                          </div>
                          <span className="text-xs text-slate-400 font-mono">{count} mẫu</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* 5. Loại mẫu ˅ */}
            <div className="relative hidden sm:block">
              <div className="flex items-center">
                <button
                  onClick={() => {
                    setTypeOpen(!typeOpen);
                    setCatOpen(false);
                    setPriceOpen(false);
                    setSortOpen(false);
                  }}
                  className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border flex items-center gap-2 transition-all ${
                    selectedType !== 'all'
                      ? 'bg-[#84cc16] text-slate-950 border-[#84cc16] font-bold shadow-md shadow-lime-500/25'
                      : 'bg-white/5 border-white/15 text-slate-200 hover:bg-white/10 hover:border-white/30 backdrop-blur-md'
                  }`}
                >
                  <span>{selectedType === 'all' ? 'Loại mẫu' : selectedTypeLabel}</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${typeOpen ? 'rotate-180' : ''}`} />
                </button>
                {selectedType !== 'all' && (
                  <button
                    onClick={() => setSelectedType('all')}
                    title="Bỏ lọc loại mẫu"
                    className="ml-1 w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center text-xs"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Dropdown Menu Loại Mẫu */}
              {typeOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-[#140b38]/95 backdrop-blur-2xl text-white rounded-xl shadow-2xl border border-white/20 p-2 z-50 animate-in fade-in duration-150">
                  {TEMPLATE_TYPES.map((t) => (
                    <button
                      key={t.key}
                      onClick={() => {
                        setSelectedType(t.key);
                        setTypeOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs sm:text-sm text-left transition-colors ${
                        selectedType === t.key ? 'bg-white/15 font-bold text-white' : 'hover:bg-white/5 text-slate-300'
                      }`}
                    >
                      <span>{t.label}</span>
                      {selectedType === t.key && <Check className="w-3.5 h-3.5 text-lime-400" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Reset Filters Button */}
            {activeFiltersCount > 0 && (
              <button
                onClick={() => {
                  setIsNewFilter(false);
                  setIsSaleFilter(false);
                  setIs3DFilter(false);
                  setSelectedCategory('All');
                  setSelectedPricePreset(0);
                  setPriceMinInput('');
                  setPriceMaxInput('');
                  setSelectedType('all');
                }}
                className="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Đặt lại</span>
              </button>
            )}
          </div>
        </div>

        {/* ========================================================
            3. SUB-ROW: COUNT & SẮP XẾP DROPDOWN (MATCHING MRWEB)
            ======================================================== */}
        <div className="flex items-center justify-between pt-1 border-b border-white/10 pb-4 text-xs sm:text-sm text-slate-300 relative z-20">
          <div>
            Hiển thị <strong className="text-white font-bold">{Math.min(visibleCount, filteredTemplates.length)}</strong> / {filteredTemplates.length} giao diện
          </div>

          {/* Sắp xếp dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setSortOpen(!sortOpen);
                setCatOpen(false);
                setPriceOpen(false);
                setTypeOpen(false);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white font-medium transition-colors"
            >
              <ArrowUpDown className="w-3.5 h-3.5" />
              <span>
                {sortBy === 'featured' && 'Sắp xếp: Mặc định'}
                {sortBy === 'price-asc' && 'Giá: Thấp đến Cao'}
                {sortBy === 'price-desc' && 'Giá: Cao đến Thấp'}
                {sortBy === 'newest' && 'Mới nhất'}
                {sortBy === 'rating' && 'Đánh giá cao nhất'}
              </span>
              <ChevronDown className={`w-3 h-3 transition-transform ${sortOpen ? 'rotate-180' : ''}`} />
            </button>

            {sortOpen && (
              <div className="absolute top-full right-0 mt-1.5 w-52 bg-[#140b38]/95 backdrop-blur-2xl text-white rounded-xl shadow-2xl border border-white/20 p-1.5 z-50 animate-in fade-in duration-150">
                {[
                  { key: 'featured', label: 'Mặc định / Nổi bật' },
                  { key: 'price-asc', label: 'Giá: Thấp đến Cao' },
                  { key: 'price-desc', label: 'Giá: Cao đến Thấp' },
                  { key: 'newest', label: 'Mới nhất' },
                  { key: 'rating', label: 'Đánh giá cao nhất' },
                ].map((s) => (
                  <button
                    key={s.key}
                    onClick={() => {
                      setSortBy(s.key as any);
                      setSortOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs text-left transition-colors ${
                      sortBy === s.key ? 'bg-white/15 font-bold text-white' : 'hover:bg-white/5 text-slate-300'
                    }`}
                  >
                    <span>{s.label}</span>
                    {sortBy === s.key && <Check className="w-3.5 h-3.5 text-lime-400" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 4. GRID OF WEBSITE CARDS (3 COLUMNS CLONED FROM MRWEB) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredTemplates.slice(0, visibleCount).map((template, cardIdx) => {
            const is3D = ['maison-vell', 'offcut', 'offcut-atelier', 'virtual-fit', 'spin-product', 'try-the-look', 'novu-london'].includes(template.demoType);

            return (
              <article
                key={template.id}
                className="group rounded-2xl bg-[#140b38]/85 hover:bg-[#180e44]/95 border border-white/10 hover:border-lime-400/50 shadow-xl hover:shadow-2xl hover:shadow-lime-500/10 backdrop-blur-md overflow-hidden transition-all duration-300 flex flex-col justify-between mrweb-card"
              >
                {/* TOP: MACOS BROWSER WINDOW MOCKUP */}
                <div>
                  {/* macOS Browser bar (sBar) */}
                  <div className="bg-[#120826] px-3.5 py-2 flex items-center justify-between border-b border-white/10">
                    {/* 3 dots */}
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                      <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                      <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                    </div>

                    {/* Domain pill with SSL lock */}
                    <div className="flex items-center gap-1 px-3 py-0.5 rounded-full bg-black/60 text-[10px] font-mono text-slate-300 max-w-[210px] truncate border border-white/10">
                      <Lock className="w-2.5 h-2.5 text-emerald-400 shrink-0" />
                      <span className="truncate">{template.domainPreview || `${template.slug}.pvq.web`}</span>
                    </div>

                    <div className="w-6" />
                  </div>

                  {/* SCREEN PREVIEW CONTAINER WITH HOVER SCROLL */}
                  <div
                    onClick={() => openLiveDemo(template)}
                    className="relative mockup-screen cursor-pointer"
                  >
                    {is3D ? (
                      /* Live Interactive Screen */
                      <div className="w-full h-full relative pointer-events-none">
                        <MiniLiveWebScreen
                          demoUrl={template.demoUrl}
                          fallbackImage={template.previewImage}
                          title={template.name}
                        />
                        <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded text-[10px] font-mono bg-black/70 text-lime-400 border border-lime-500/30 backdrop-blur-md">
                          ✦ 3D Live Interactive
                        </div>
                      </div>
                    ) : (
                      /* Smooth Hover Scroll Image Mockup - Eager loading for top rows prevents blur */
                      <img
                        src={template.previewImage}
                        alt={template.name}
                        className="mockup-screen-img"
                        loading={cardIdx < 6 ? 'eager' : 'lazy'}
                        decoding="async"
                        fetchPriority={cardIdx < 3 ? 'high' : 'auto'}
                      />
                    )}

                    {/* Sale / Bán chạy badge */}
                    {template.discountPercent && (
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded text-[11px] font-bold bg-[#84cc16] text-slate-950 shadow-md">
                        Ưu Đãi -{template.discountPercent}%
                      </span>
                    )}
                  </div>
                </div>

                {/* BOTTOM: CARD BODY & ACTIONS (MATCHING MRWEB ITEXT) */}
                <div className="p-4 sm:p-5 space-y-3 flex-1 flex flex-col justify-between">
                  {/* Category & SKU row (iHead) */}
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span className="font-mono text-slate-300 font-semibold">{template.sku || `#${template.id.slice(0, 4)}`}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-500" />
                    <span className="truncate">{template.category}</span>
                  </div>

                  {/* Title (iTitle) */}
                  <h3
                    onClick={() => openLiveDemo(template)}
                    className="text-base sm:text-lg font-bold text-white group-hover:text-lime-400 transition-colors cursor-pointer truncate"
                    title={template.name}
                  >
                    {template.name}
                  </h3>

                  {/* Price & Action Buttons (iFoot & iBtns) */}
                  <div className="flex items-center justify-between gap-3 pt-3 border-t border-white/10">
                    {/* Prices */}
                    <div>
                      {template.originalPriceVND && template.originalPriceVND > template.priceVND ? (
                        <div className="flex flex-col">
                          <span className="text-xs text-slate-400 line-through">
                            {formatPrice(template.originalPriceVND)}
                          </span>
                          <span className="text-base sm:text-lg font-extrabold text-[#84cc16] tracking-tight">
                            {formatPrice(template.priceVND)}
                          </span>
                        </div>
                      ) : (
                        <div className="flex flex-col">
                          <span className="text-[11px] text-slate-400 font-medium">Giá từ</span>
                          <span className="text-base sm:text-lg font-extrabold text-white tracking-tight">
                            {formatPrice(template.priceVND)}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-2">
                      {/* Square Eye Button (Xem thử trực tiếp) */}
                      <button
                        onClick={() => openLiveDemo(template)}
                        title="Xem demo giao diện trực tiếp"
                        aria-label="Xem demo"
                        className="w-10 h-10 rounded-lg border border-white/20 bg-white/5 hover:bg-white/15 flex items-center justify-center text-slate-200 hover:text-white transition-all active:scale-95"
                      >
                        <Eye className="w-4 h-4" />
                      </button>

                      {/* Lime Green Button (Dùng mẫu này) */}
                      <button
                        onClick={() => openConsultation(template)}
                        className="px-4 py-2.5 rounded-lg bg-[#84cc16] hover:bg-[#94e016] text-slate-950 font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-all shadow-md shadow-lime-500/25 active:scale-95"
                      >
                        <span>Dùng mẫu này</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Load More Button */}
        {visibleCount < filteredTemplates.length && (
          <div className="text-center pt-4">
            <button
              onClick={() => setVisibleCount((prev) => prev + 6)}
              className="px-8 py-3 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold text-sm backdrop-blur-md transition-all active:scale-95 shadow-lg"
            >
              Tải thêm giao diện ({filteredTemplates.length - visibleCount} còn lại)
            </button>
          </div>
        )}
      </section>

        {/* ========================================================
            5. SECTION: BENEFITS (EXACT MATCH TO ẢNH 5 - MRWEB)
            ======================================================== */}
        <section id="benefits" className="pt-16 sm:pt-24 border-t border-white/10">
          <div className="max-w-7xl mx-auto space-y-10">
            {/* Header: Left badge + Center Title */}
            <ScrollReveal direction="up" distance={30}>
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded bg-[#84cc16] inline-block shadow-sm shadow-lime-500/50" />
                  <span className="text-sm font-bold text-white tracking-wide">Vì Sao Chọn pvq.web</span>
                </div>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight text-center mt-4 sm:mt-2">
                Lợi Ích Khi Chọn Giao Diện pvq.web
              </h2>
            </ScrollReveal>

            {/* 5 Cards Row (Exact match to Ảnh 5) */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 list-none p-0 m-0">
              {[
                {
                  icon: Zap,
                  title: 'Ra mắt nhanh',
                  desc: 'Chọn mẫu có sẵn, website lên sóng chỉ trong vài ngày'
                },
                {
                  icon: Search,
                  title: 'Chuẩn SEO sẵn',
                  desc: 'Tiêu đề, sitemap, URL thân thiện được cấu hình sẵn, dễ lên top Google'
                },
                {
                  icon: ShieldCheck,
                  title: 'Bảo mật HTTPS',
                  desc: 'Chứng chỉ SSL, sao lưu dữ liệu định kỳ, an tâm vận hành'
                },
                {
                  icon: SlidersHorizontal,
                  title: 'Tự quản trị dễ dàng',
                  desc: 'Tự thêm bài, đổi ảnh, cập nhật giá, không cần biết code'
                },
                {
                  icon: Sparkles,
                  title: 'Đẹp trên mọi thiết bị',
                  desc: 'Thiết kế hiện đại, hiển thị mượt trên máy tính, tablet và điện thoại'
                },
              ].map((b, i) => (
                <ScrollReveal key={i} direction="up" distance={35} delay={i * 80}>
                  <li
                    className="p-5 rounded-2xl bg-[#120d2c]/85 border border-white/10 hover:border-lime-400/40 backdrop-blur-md transition-all space-y-3 group h-full shadow-lg hover:shadow-lime-500/5 hover:-translate-y-1 duration-300"
                  >
                    <div className="w-10 h-10 rounded-xl bg-lime-500/10 border border-lime-500/20 text-[#84cc16] flex items-center justify-center font-bold group-hover:scale-110 group-hover:bg-[#84cc16] group-hover:text-slate-950 transition-all">
                      <b.icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-white group-hover:text-lime-300 transition-colors tracking-tight">
                      {b.title}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {b.desc}
                    </p>
                  </li>
                </ScrollReveal>
              ))}
            </ul>
          </div>
        </section>

        {/* ========================================================
            6. SECTION: PROCESS (QUY TRÌNH TRIỂN KHAI 4 BƯỚC - ẢNH 6)
            ======================================================== */}
        <section className="pt-16 sm:pt-20">
          <ScrollReveal direction="up" distance={30}>
            <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
              <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-white/10 text-slate-200 border border-white/15 uppercase tracking-wider inline-block">
                Quy Trình
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Từ Giao Diện Có Sẵn Đến Website Của Bạn
              </h2>
              <p className="text-sm text-slate-300">
                Bạn chuẩn bị nội dung, pvq.web lo phần còn lại.
              </p>
            </div>
          </ScrollReveal>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 list-none p-0 m-0">
            {[
              {
                step: '01',
                activeDots: 1,
                title: 'Chọn Giao Diện',
                desc: 'Xem demo và chọn mẫu hợp với ngành nghề, phong cách thương hiệu.'
              },
              {
                step: '02',
                activeDots: 2,
                title: 'Gửi Nội Dung',
                desc: 'Cung cấp logo, hình ảnh, bài viết và thông tin doanh nghiệp bạn muốn đưa lên web.'
              },
              {
                step: '03',
                activeDots: 3,
                title: 'Tinh Chỉnh & Cài Đặt',
                desc: 'pvq.web thay thế nội dung, gắn tên miền, cấu hình email và kiểm tra toàn diện.'
              },
              {
                step: '04',
                activeDots: 4,
                title: 'Bàn Giao & Vận Hành',
                desc: 'Nhận website hoàn chỉnh, hướng dẫn quản trị và kích hoạt bảo hành trọn đời.'
              },
            ].map((p, i) => (
              <ScrollReveal key={i} direction="up" distance={32} delay={i * 90}>
                <li
                  className="p-6 rounded-2xl bg-[#140b38]/70 border border-white/10 hover:border-lime-400/40 backdrop-blur-md relative overflow-hidden space-y-4 group transition-all h-full"
                >
                  {/* Step number & progress dots */}
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-black text-white/30 font-mono group-hover:text-lime-400 transition-colors">
                      {p.step}
                    </span>
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      {[1, 2, 3, 4].map((dot) => (
                        <span
                          key={dot}
                          className={`w-2 h-2 rounded-full transition-colors ${
                            dot <= p.activeDots ? 'bg-[#84cc16]' : 'bg-white/20'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-white group-hover:text-lime-300 transition-colors">{p.title}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{p.desc}</p>
                  </div>
                </li>
              </ScrollReveal>
            ))}
          </ol>
        </section>

        {/* ========================================================
            7. SECTION: FAQS (CÂU HỎI THƯỜNG GẶP - ẢNH 6)
            ======================================================== */}
        <section className="pt-16 sm:pt-20 border-t border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* Left Column: Heading & Hotline call */}
            <ScrollReveal direction="up" distance={30} className="lg:col-span-5 space-y-4">
              <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-white/10 text-slate-200 border border-white/15 uppercase tracking-wider inline-block">
                Hỏi Đáp
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Câu Hỏi Thường Gặp
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Chưa thấy câu trả lời bạn cần? Gọi ngay{' '}
                <a href="tel:0397475887" className="text-lime-400 font-bold underline">
                  0397.475.887
                </a>{' '}
                hoặc gửi email về{' '}
                <a href="mailto:hello@pvqweb.vn" className="text-lime-400 font-bold underline">
                  hello@pvqweb.vn
                </a>.
              </p>
            </ScrollReveal>

            {/* Right Column: Accordion List */}
            <div className="lg:col-span-7 space-y-3">
              {[
                {
                  q: 'Sau khi chọn mẫu, bao lâu thì website hoàn thành?',
                  a: 'Thông thường website sẽ hoàn thành và bàn giao trong 24 – 48 giờ làm việc sau khi pvq.web nhận đủ thông tin, logo và nội dung cơ bản từ bạn.'
                },
                {
                  q: 'Tôi có thể thay đổi màu sắc, bố cục và nội dung của mẫu không?',
                  a: 'Hoàn toàn được! Sau khi chọn mẫu, kỹ thuật viên pvq.web sẽ hỗ trợ bạn thay thế logo, đổi tông màu chủ đạo theo nhận diện thương hiệu, cập nhật banner và số hotline miễn phí.'
                },
                {
                  q: 'Giá giao diện đã bao gồm tên miền và hosting chưa?',
                  a: 'Đã bao gồm trọn gói! Tất cả các mẫu website tại pvq.web đều được tặng kèm 1 năm sử dụng tên miền quốc tế .com và 1 năm Hosting SSD NVMe tốc độ cao.'
                },
                {
                  q: 'Website có chuẩn SEO và hiển thị tốt trên điện thoại không?',
                  a: '100% mẫu giao diện được lập trình chuẩn SEO Google onpage, tối ưu thẻ meta, sitemap XML và tự động tương thích hoàn hảo trên iPhone, Android, iPad và Desktop.'
                },
                {
                  q: 'Sau khi nhận bàn giao, tôi có tự thêm sản phẩm được không?',
                  a: 'Được chứ! Chúng tôi cung cấp trang quản trị tiếng Việt trực quan, kèm tài liệu và video hướng dẫn chi tiết giúp bạn dễ dàng tự đăng bài, thêm sản phẩm và quản lý đơn hàng.'
                },
              ].map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <ScrollReveal key={idx} direction="up" distance={24} delay={idx * 60}>
                    <div
                      className="rounded-xl border border-white/10 bg-[#140b38]/70 backdrop-blur-md overflow-hidden transition-all"
                    >
                      <button
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full p-4 sm:p-5 flex items-center justify-between text-left gap-4 hover:bg-white/5 transition-colors"
                      >
                        <h4 className="text-xs sm:text-sm font-bold text-white">
                          {faq.q}
                        </h4>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-lime-400' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-4 sm:px-5 pb-4 text-xs text-slate-300 leading-relaxed border-t border-white/5 pt-3 animate-in fade-in duration-150">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

          </div>
        </section>

        {/* ========================================================
            8. SECTION: CTA BANNER (EXACT MATCH TO ẢNH 9 - MRWEB)
            ======================================================== */}
        <section className="pt-14 sm:pt-20 pb-8">
          <ScrollReveal direction="up" distance={35}>
            <div className="rounded-3xl bg-[#0c0822]/90 border border-white/10 p-8 sm:p-14 lg:p-16 relative overflow-hidden backdrop-blur-xl shadow-2xl">
              {/* Subtle ambient green radial glow on right side (matching Ảnh 9) */}
              <div 
                className="absolute right-0 top-0 bottom-0 w-2/3 pointer-events-none"
                style={{
                  background: 'radial-gradient(ellipse at 85% 50%, rgba(132, 204, 22, 0.15) 0%, rgba(132, 204, 22, 0.04) 45%, transparent 70%)'
                }}
              />

              <div className="max-w-3xl space-y-4 relative z-10 text-left">
                {/* Left indicator: green square + Thiết Kế Riêng */}
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-3.5 h-3.5 rounded bg-[#84cc16] inline-block shadow-sm shadow-lime-500/50" />
                  <span className="text-sm font-bold text-white tracking-wide">Thiết Kế Riêng</span>
                </div>

                {/* Main Heading with green "Ưng Ý?" */}
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
                  Chưa Tìm Thấy Mẫu <span className="text-[#84cc16]">Ưng Ý?</span>
                </h2>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
                  pvq.web thiết kế giao diện độc quyền theo đúng nhận diện thương hiệu và mục tiêu kinh doanh của bạn.
                </p>

                {/* Buttons row matching Ảnh 9 */}
                <div className="flex flex-wrap items-center gap-4 pt-4">
                  <button
                    onClick={() => openConsultation()}
                    className="px-6 py-3.5 sm:px-7 sm:py-4 rounded-xl bg-[#2a273c] hover:bg-[#35314d] text-white font-bold text-xs sm:text-sm flex items-center gap-4 transition-all border border-white/10 shadow-xl active:scale-95 group"
                  >
                    <span>Cùng Thảo Luận Về Dự Án Của Bạn</span>
                    <span className="w-6 h-6 rounded-lg bg-[#84cc16] text-slate-950 flex items-center justify-center font-bold text-sm group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </button>

                  <a
                    href="tel:0397475887"
                    className="px-5 py-3.5 text-slate-400 hover:text-white font-medium text-xs sm:text-sm transition-colors"
                  >
                    Gọi 0397475887
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

      </div>

      {/* Mobile Filter Drawer */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm lg:hidden animate-in fade-in duration-200">
          <div className="w-full max-w-xs bg-[#140b38] h-full p-6 overflow-y-auto space-y-6 shadow-2xl border-l border-white/10 animate-in slide-in-from-right duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <h3 className="text-base font-bold text-white">Bộ lọc tìm kiếm</h3>
              <button
                onClick={() => setMobileDrawerOpen(false)}
                className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-slate-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Danh mục */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-300 block">Danh mục</span>
              <div className="space-y-1">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.key}
                    onClick={() => {
                      setSelectedCategory(cat.key);
                      setMobileDrawerOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs text-left ${
                      selectedCategory === cat.key ? 'bg-[#84cc16] text-slate-950 font-bold' : 'text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span className="font-mono">{categoryCounts[cat.key] || 0}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Mức giá */}
            <div className="space-y-2 pt-4 border-t border-white/10">
              <span className="text-xs font-bold text-slate-300 block">Khoảng giá</span>
              <div className="space-y-1">
                {PRICE_PRESETS.map((p, idx) => (
                  <button
                    key={p.label}
                    onClick={() => {
                      setSelectedPricePreset(idx);
                      setPriceMinInput('');
                      setPriceMaxInput('');
                      setMobileDrawerOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs text-left ${
                      selectedPricePreset === idx ? 'bg-[#84cc16] text-slate-950 font-bold' : 'text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    <span>{p.label}</span>
                    <span className="font-mono">{pricePresetCounts[idx] || 0}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-slate-300 font-mono text-sm">
          Đang tải kho mẫu pvq.web...
        </div>
      }
    >
      <HomeContent />
    </Suspense>
  );
}
