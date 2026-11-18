'use client';

import React, { useState, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { WebsiteTemplate } from '@/lib/types';
import { 
  Sparkles, Tag, ChevronDown, ArrowUpDown, Eye, 
  Lock, Check, ArrowRight, RotateCcw, ShieldCheck, 
  Zap, Clock, Phone, Gift, HelpCircle, CheckCircle2, 
  Settings, ShoppingBag, Smartphone
} from 'lucide-react';
import MiniLiveWebScreen from '@/components/MiniLiveWebScreen';

// Categories matching mrweb.vn video dropdown (sec_10.jpg)
const CATEGORIES = [
  { key: 'All', name: 'Tất cả danh mục' },
  { key: 'Doanh nghiệp', name: 'Doanh nghiệp & Công ty' },
  { key: 'Bất động sản', name: 'Bất động sản - Xây dựng' },
  { key: 'Thời trang', name: 'Thời trang - Trang sức' },
  { key: 'Du lịch', name: 'Du lịch & Khách sạn' },
  { key: 'Mỹ phẩm', name: 'Mỹ phẩm - Làm đẹp' },
  { key: 'Thực phẩm', name: 'Thực phẩm - Nhà hàng' },
  { key: 'Đồ gia dụng', name: 'Đồ gia dụng - Sinh hoạt' },
  { key: 'Công nghệ', name: 'Công nghệ & Điện máy' },
  { key: 'Thể thao', name: 'Thể thao & Dịch vụ' },
  { key: 'Sức khỏe', name: 'Sức khỏe & Yến sào' },
  { key: 'Thủ công', name: 'Thủ công & Quà tặng' },
  { key: '3D Live', name: 'Mẫu 3D Runway Interactive' },
];

const CATEGORY_MAP: Record<string, string[]> = {
  'Doanh nghiệp': ['business', 'doanh nghiệp'],
  'Bất động sản': ['real estate', 'bất động sản', 'xây dựng'],
  'Thời trang': ['e-commerce', 'thời trang', 'trang sức', 'clothing', 'fashion', 'runway', 'fit'],
  'Du lịch': ['hotel', 'du lịch', 'khách sạn'],
  'Mỹ phẩm': ['beauty', 'mỹ phẩm', 'làm đẹp', 'spa'],
  'Thực phẩm': ['restaurant', 'thực phẩm', 'nhà hàng', 'f&b', 'coffee', 'cafe'],
  'Đồ gia dụng': ['interior', 'đồ gia dụng', 'sinh hoạt', 'nội thất', 'home', 'cookware', 'bed'],
  'Công nghệ': ['technology', 'công nghệ', 'điện máy', 'pc', 'music'],
  'Thể thao': ['sport', 'thể thao'],
  'Sức khỏe': ['health', 'sức khỏe', 'yến sào'],
  'Thủ công': ['craft', 'thủ công', 'quà tặng', 'gốm', 'terra'],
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
  { key: '3d', label: '3D Live Runway (Tương tác vật lý)' },
  { key: 'Multi Page', label: 'Multi Page (Đa trang chuẩn SEO)' },
  { key: 'One Page', label: 'One Page (Landing Page chuyển đổi)' },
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

  // Dropdown toggles
  const [catOpen, setCatOpen] = useState(false);
  const [priceOpen, setPriceOpen] = useState(false);
  const [typeOpen, setTypeOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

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

  return (
    <div className="min-h-screen bg-white text-slate-900 pb-24 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pt-4 sm:pt-6">
        
        {/* ========================================================
            1. HEADING: MẪU WEBSITE (EXACT MATCH IMAGE 4)
            ======================================================== */}
        <div className="space-y-1">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight font-sans">
            Mẫu Website
          </h1>
          <p className="text-sm sm:text-base font-bold text-slate-800 pt-3">
            Chọn theo tiêu chí
          </p>
        </div>

        {/* ========================================================
            2. Ô CHỌN MỤC ĐƠN GIẢN (MATCHING THE 5 FILTER BOXES IN IMAGE 4)
            ======================================================== */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 relative z-30">
          
          {/* 1. Mẫu mới */}
          <button
            onClick={() => setIsNewFilter(!isNewFilter)}
            className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border flex items-center gap-2 transition-all ${
              isNewFilter
                ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                : 'bg-[#f4f4f5] hover:bg-[#e4e4e7] border-slate-200/80 text-slate-800'
            }`}
          >
            <Sparkles className={`w-3.5 h-3.5 ${isNewFilter ? 'text-amber-300' : 'text-slate-600'}`} />
            <span>Mẫu mới</span>
          </button>

          {/* 2. Khuyến mãi */}
          <button
            onClick={() => setIsSaleFilter(!isSaleFilter)}
            className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border flex items-center gap-2 transition-all ${
              isSaleFilter
                ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                : 'bg-[#f4f4f5] hover:bg-[#e4e4e7] border-slate-200/80 text-slate-800'
            }`}
          >
            <Tag className={`w-3.5 h-3.5 ${isSaleFilter ? 'text-red-400' : 'text-slate-600'}`} />
            <span>Khuyến mãi</span>
          </button>

          {/* 3. Danh mục ˅ (Matching sec_10.jpg) */}
          <div className="relative">
            <button
              onClick={() => {
                setCatOpen(!catOpen);
                setPriceOpen(false);
                setTypeOpen(false);
                setSortOpen(false);
              }}
              className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border flex items-center gap-2 transition-all ${
                selectedCategory !== 'All'
                  ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                  : 'bg-[#f4f4f5] hover:bg-[#e4e4e7] border-slate-200/80 text-slate-800'
              }`}
            >
              <span>{selectedCategory === 'All' ? 'Danh mục' : selectedCategoryLabel}</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${catOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Menu (sec_10.jpg with radio and counters) */}
            {catOpen && (
              <div className="absolute top-full left-0 mt-2 w-72 max-h-80 overflow-y-auto bg-white text-slate-900 rounded-xl shadow-2xl border border-slate-200 p-2 z-50 animate-in fade-in duration-150">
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
                        isSelected ? 'bg-slate-100 font-bold text-slate-950' : 'hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                          isSelected ? 'border-lime-600 bg-[#84cc16]' : 'border-slate-400'
                        }`}>
                          {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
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

          {/* 4. Mức giá ˅ (Matching frame_12s.jpg) */}
          <div className="relative">
            <button
              onClick={() => {
                setPriceOpen(!priceOpen);
                setCatOpen(false);
                setTypeOpen(false);
                setSortOpen(false);
              }}
              className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border flex items-center gap-2 transition-all ${
                selectedPricePreset !== 0 || priceMinInput || priceMaxInput
                  ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                  : 'bg-[#f4f4f5] hover:bg-[#e4e4e7] border-slate-200/80 text-slate-800'
              }`}
            >
              <span>Mức giá</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${priceOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Menu (frame_12s.jpg) */}
            {priceOpen && (
              <div className="absolute top-full left-0 mt-2 w-80 bg-white text-slate-900 rounded-xl shadow-2xl border border-slate-200 p-4 z-50 animate-in fade-in duration-150 space-y-4">
                {/* Inputs range */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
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
                        className="w-full pl-3 pr-10 py-1.5 rounded-lg border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-lime-500"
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
                        className="w-full pl-3 pr-10 py-1.5 rounded-lg border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-lime-500"
                      />
                      <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-slate-400">triệu</span>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-400">Đơn vị: triệu đồng. Có thể nhập số lẻ, ví dụ 1,5.</p>
                </div>

                {/* Presets */}
                <div className="space-y-1 pt-2 border-t border-slate-100">
                  <span className="text-xs font-bold text-slate-800 block mb-2">Khoảng giá có sẵn</span>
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
                          isSelected ? 'bg-slate-100 font-bold text-slate-950' : 'hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                            isSelected ? 'border-lime-600 bg-[#84cc16]' : 'border-slate-400'
                          }`}>
                            {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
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
          <div className="relative">
            <button
              onClick={() => {
                setTypeOpen(!typeOpen);
                setCatOpen(false);
                setPriceOpen(false);
                setSortOpen(false);
              }}
              className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border flex items-center gap-2 transition-all ${
                selectedType !== 'all'
                  ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                  : 'bg-[#f4f4f5] hover:bg-[#e4e4e7] border-slate-200/80 text-slate-800'
              }`}
            >
              <span>{selectedType === 'all' ? 'Loại mẫu' : selectedTypeLabel}</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${typeOpen ? 'rotate-180' : ''}`} />
            </button>

            {typeOpen && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-white text-slate-900 rounded-xl shadow-2xl border border-slate-200 p-2 z-50 animate-in fade-in duration-150">
                {TEMPLATE_TYPES.map((t) => (
                  <button
                    key={t.key}
                    onClick={() => {
                      setSelectedType(t.key);
                      setTypeOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs sm:text-sm text-left transition-colors ${
                      selectedType === t.key ? 'bg-slate-100 font-bold text-slate-950' : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <span>{t.label}</span>
                    {selectedType === t.key && <Check className="w-3.5 h-3.5 text-lime-600" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Clear filters if any active */}
          {(isNewFilter || isSaleFilter || is3DFilter || selectedCategory !== 'All' || selectedPricePreset !== 0 || priceMinInput || priceMaxInput || selectedType !== 'all') && (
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
              className="px-3 py-2 text-xs font-semibold text-slate-500 hover:text-slate-900 flex items-center gap-1.5 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Đặt lại</span>
            </button>
          )}
        </div>

        {/* ========================================================
            3. SUB-ROW: COUNT & SẮP XẾP (MATCHING IMAGE 4)
            ======================================================== */}
        <div className="flex items-center justify-between pt-2 border-b border-slate-200 pb-4 text-xs sm:text-sm text-slate-500 relative z-20">
          <div>
            Hiển thị <strong className="text-slate-900 font-bold">{filteredTemplates.length}</strong> / {templates.length} giao diện
          </div>

          {/* Dropdown: Sắp xếp */}
          <div className="relative">
            <button
              onClick={() => {
                setSortOpen(!sortOpen);
                setCatOpen(false);
                setPriceOpen(false);
                setTypeOpen(false);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-medium transition-colors shadow-sm"
            >
              <ArrowUpDown className="w-3.5 h-3.5" />
              <span>Sắp xếp</span>
              <ChevronDown className={`w-3 h-3 transition-transform ${sortOpen ? 'rotate-180' : ''}`} />
            </button>

            {sortOpen && (
              <div className="absolute top-full right-0 mt-1.5 w-48 bg-white text-slate-900 rounded-xl shadow-2xl border border-slate-200 p-1.5 z-50 animate-in fade-in duration-150">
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
                      sortBy === s.key ? 'bg-slate-100 font-bold text-slate-950' : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <span>{s.label}</span>
                    {sortBy === s.key && <Check className="w-3.5 h-3.5 text-lime-600" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ========================================================
            4. PRODUCTS GRID (MATCHING IMAGE 4 PIXEL-PERFECT)
            ======================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredTemplates.map((template) => {
            const is3D = ['maison-vell', 'offcut', 'offcut-atelier', 'virtual-fit', 'spin-product', 'try-the-look', 'novu-london'].includes(template.demoType);

            return (
              <div
                key={template.id}
                className="group rounded-2xl bg-white border border-slate-200/90 hover:border-lime-500/60 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* TOP: BROWSER WINDOW MOCKUP (IMAGE 4) */}
                <div>
                  {/* macOS Browser bar */}
                  <div className="bg-[#1c1c1f] px-3.5 py-2 flex items-center justify-between border-b border-slate-800">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                      <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                      <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                    </div>
                    {/* Domain pill with SSL lock */}
                    <div className="flex items-center gap-1 px-3 py-0.5 rounded-full bg-black/60 text-[10px] font-mono text-slate-300 max-w-[210px] truncate">
                      <Lock className="w-2.5 h-2.5 text-emerald-400 shrink-0" />
                      <span className="truncate">{template.domainPreview || `${template.slug}.pvq.web`}</span>
                    </div>
                    <div className="w-6" />
                  </div>

                  {/* SCREEN PREVIEW */}
                  <div
                    onClick={() => openLiveDemo(template)}
                    className="relative aspect-[16/10] bg-slate-900 overflow-hidden cursor-pointer"
                  >
                    {is3D ? (
                      /* Live Interactive Screen */
                      <div className="w-full h-full relative pointer-events-none">
                        <MiniLiveWebScreen
                          demoUrl={template.demoUrl}
                          fallbackImage={template.previewImage}
                          title={template.name}
                        />
                        <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded text-[10px] font-mono bg-black/70 text-lime-400 border border-lime-500/30">
                          ✦ 3D Live Interactive
                        </div>
                      </div>
                    ) : (
                      /* High Quality Image Preview with smooth scroll on hover */
                      <div className="w-full h-full relative overflow-hidden">
                        <img
                          src={template.previewImage}
                          alt={template.name}
                          className="w-full h-full object-cover object-top transition-transform duration-700 ease-in-out group-hover:scale-105"
                        />
                      </div>
                    )}

                    {/* Sale / Bán chạy badge */}
                    {template.discountPercent && (
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded text-[11px] font-bold bg-red-600 text-white shadow-md">
                        Bán chạy -{template.discountPercent}%
                      </span>
                    )}
                  </div>
                </div>

                {/* BOTTOM: CARD BODY & ACTIONS (MATCHING IMAGE 4) */}
                <div className="p-4 sm:p-5 space-y-4 bg-white">
                  {/* Title */}
                  <h3
                    onClick={() => openLiveDemo(template)}
                    className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-lime-700 transition-colors cursor-pointer truncate"
                  >
                    {template.name}
                  </h3>

                  {/* Price & Action Buttons */}
                  <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
                    {/* Price column */}
                    <div>
                      {template.originalPriceVND && template.originalPriceVND > template.priceVND ? (
                        <div className="flex flex-col">
                          <span className="text-xs text-slate-400 line-through">
                            {formatPrice(template.originalPriceVND)}
                          </span>
                          <span className="text-base sm:text-lg font-extrabold text-red-600 tracking-tight">
                            {formatPrice(template.priceVND)}
                          </span>
                        </div>
                      ) : (
                        <div className="flex flex-col">
                          <span className="text-[11px] text-slate-500 font-medium">Giá từ</span>
                          <span className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">
                            {formatPrice(template.priceVND)}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Action buttons matching Image 4 */}
                    <div className="flex items-center gap-2">
                      {/* Square Eye Button (Xem thử) */}
                      <button
                        onClick={() => openLiveDemo(template)}
                        title="Xem thử giao diện tương tác"
                        className="w-10 h-10 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 flex items-center justify-center text-slate-700 hover:text-slate-950 transition-all active:scale-95 shadow-sm"
                      >
                        <Eye className="w-4 h-4" />
                      </button>

                      {/* Lime Green Button (Dùng mẫu này) */}
                      <button
                        onClick={() => openConsultation(template)}
                        className="px-4 py-2.5 rounded-lg bg-[#84cc16] hover:bg-[#94e016] text-slate-950 font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-all shadow-sm active:scale-95"
                      >
                        <span>Dùng mẫu này</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ========================================================
            5. VÌ SAO CHỌN PVQ.WEB (BENEFITS FROM MRWEB)
            ======================================================== */}
        <section className="pt-16 sm:pt-24 border-t border-slate-200">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-lime-100 text-lime-800 border border-lime-300 uppercase tracking-wider">
              Cam kết chất lượng
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Vì sao khách hàng chọn pvq.web?
            </h2>
            <p className="text-sm text-slate-600">
              Giải pháp toàn diện giúp doanh nghiệp sở hữu website đẳng cấp, tốc độ vượt trội và chuyển đổi đơn hàng cao nhất.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Clock,
                title: 'Bàn giao nhanh trong 24 giờ',
                desc: 'Website dựng trên nền tảng tối ưu hóa, hoàn thiện nội dung và bàn giao sẵn sàng kinh doanh chỉ trong 1 ngày làm việc.'
              },
              {
                icon: Zap,
                title: 'Chuẩn SEO Google & Tốc độ cao',
                desc: 'Điểm Google PageSpeed 95+, cấu trúc Schema Rich Snippets, tối ưu chuẩn SEO onpage giúp từ khóa nhanh lên top.'
              },
              {
                icon: Gift,
                title: 'Tặng Tên Miền .COM & Hosting SSD',
                desc: 'Trọn gói không phát sinh: miễn phí tên miền quốc tế .com 1 năm và máy chủ SSD NVMe tốc độ cao không giới hạn băng thông.'
              },
              {
                icon: ShieldCheck,
                title: 'Bảo hành & Hỗ trợ kỹ thuật trọn đời',
                desc: 'Đội ngũ kỹ thuật túc trực 24/7 qua Zalo và Hotline, sao lưu dữ liệu tự động hàng tuần và vá lỗi bảo mật trọn đời.'
              },
              {
                icon: Smartphone,
                title: '100% Tương thích Mobile & Tablet',
                desc: 'Thiết kế chuẩn Mobile-First mang lại trải nghiệm vuốt chạm mượt mà trên iPhone, iPad, Android và Desktop.'
              },
              {
                icon: ShoppingBag,
                title: 'Tích hợp VietQR & Quản lý dễ dàng',
                desc: 'Khách hàng quét mã chuyển khoản nhận diện tiền vào tự động. Trang quản trị tiếng Việt đơn giản, ai cũng dùng được.'
              },
            ].map((b, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-lime-500/50 hover:bg-white hover:shadow-lg transition-all space-y-3"
              >
                <div className="w-12 h-12 rounded-xl bg-lime-100 text-lime-700 flex items-center justify-center font-bold">
                  <b.icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-slate-900">{b.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================
            6. QUY TRÌNH 4 BƯỚC (MRWEB PROCESS)
            ======================================================== */}
        <section className="pt-16 sm:pt-20">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-800 border border-slate-300 uppercase tracking-wider">
              Quy trình triển khai
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Từ giao diện có sẵn đến website của bạn
            </h2>
            <p className="text-sm text-slate-600">
              Chỉ 4 bước đơn giản để biến mẫu giao diện thành website mang đậm dấu ấn thương hiệu riêng.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Chọn mẫu giao diện',
                desc: 'Khám phá kho 95+ mẫu website, bấm xem thử trực tiếp trên điện thoại & máy tính để chọn mẫu ưng ý nhất.'
              },
              {
                step: '02',
                title: 'Tùy biến nhận diện',
                desc: 'Gửi logo, hình ảnh, bài viết và bảng giá. Đội ngũ pvq.web thay thế toàn bộ theo phong cách của bạn.'
              },
              {
                step: '03',
                title: 'Tích hợp tên miền',
                desc: 'Cài đặt tên miền chính thức, cấu hình chứng chỉ bảo mật SSL, tích hợp cổng thanh toán VietQR và Zalo chat.'
              },
              {
                step: '04',
                title: 'Bàn giao & Vận hành',
                desc: 'Bàn giao toàn bộ quyền quản trị website, hướng dẫn sử dụng 1-1 và kích hoạt chế độ bảo hành kỹ thuật trọn đời.'
              },
            ].map((p, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm relative overflow-hidden space-y-3"
              >
                <span className="text-3xl font-black text-slate-200 font-mono block">
                  {p.step}
                </span>
                <h3 className="text-base font-bold text-slate-900">{p.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================
            7. FAQ (CÂU HỎI THƯỜNG GẶP)
            ======================================================== */}
        <section className="pt-16 sm:pt-20 border-t border-slate-200">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Câu hỏi thường gặp
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Mọi thắc mắc của bạn về chi phí, quy trình bàn giao và bảo hành website tại pvq.web.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {[
              {
                q: 'Chi phí mua mẫu website tại pvq.web là bao nhiêu?',
                a: 'Giá chọn mẫu có sẵn chỉ từ 750.000 đ – 1.950.000 đ trọn gói. Đã bao gồm tên miền quốc tế .com 1 năm và máy chủ lưu trữ Hosting SSD NVMe tốc độ cao.'
              },
              {
                q: 'Tôi có thể yêu cầu đổi màu sắc, logo và font chữ được không?',
                a: 'Hoàn toàn miễn phí! Sau khi chọn mẫu, chuyên viên pvq.web sẽ hỗ trợ bạn thay đổi logo thương hiệu, bảng màu chủ đạo, số điện thoại hotline và địa chỉ showroom.'
              },
              {
                q: 'Website có tương thích tốt trên điện thoại không?',
                a: '100% mẫu giao diện tại pvq.web được tối ưu hóa theo tiêu chuẩn Responsive Mobile-First, tự động hiển thị hoàn hảo trên mọi kích thước màn hình điện thoại và máy tính bảng.'
              },
              {
                q: 'Sau khi nhận bàn giao, tôi có tự thêm sản phẩm được không?',
                a: 'Có, pvq.web trang bị hệ thống quản trị nội dung hoàn toàn bằng tiếng Việt rất trực quan, kèm video hướng dẫn từng thao tác chi tiết để bạn dễ dàng quản lý.'
              },
            ].map((faq, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-slate-50/60 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                  className="w-full p-4 text-left font-bold text-sm text-slate-900 flex items-center justify-between gap-4 hover:bg-slate-100 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${openFaqIndex === idx ? 'rotate-180' : ''}`} />
                </button>
                {openFaqIndex === idx && (
                  <div className="p-4 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 bg-white">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================
            8. CTA BANNER HOTLINE (MATCHING PVQ.WEB)
            ======================================================== */}
        <section className="pt-12">
          <div className="rounded-3xl bg-slate-950 text-white p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
            <div className="space-y-3 text-center md:text-left">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-lime-400 text-slate-950">
                Tư Vấn Thiết Kế Riêng
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                Bạn cần một website độc quyền mang bản sắc thương hiệu?
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 max-w-xl">
                Liên hệ ngay hotline để trao đổi trực tiếp với kỹ sư phần mềm pvq.web và nhận báo giá ưu đãi nhất.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <a
                href="tel:0981427229"
                className="px-6 py-3.5 rounded-xl bg-[#84cc16] hover:bg-[#94e016] text-slate-950 font-extrabold text-sm flex items-center gap-2 shadow-lg transition-transform active:scale-95"
              >
                <Phone className="w-4 h-4 fill-current" />
                <span>Gọi 0981.427.229</span>
              </a>
              <button
                onClick={() => openConsultation()}
                className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 transition-colors"
              >
                Nhận Tư Vấn Miễn Phí
              </button>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<div className="min-h-screen pt-32 text-center text-slate-900">Đang tải kho mẫu website pvq.web...</div>}>
      <HomeContent />
    </Suspense>
  );
}
