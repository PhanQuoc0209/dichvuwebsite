'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { 
  X, Laptop, Tablet, Smartphone, ExternalLink, 
  CheckCircle2, ShoppingBag, Calendar, Star, ShieldCheck, 
  ArrowRight, Sparkles 
} from 'lucide-react';

export default function LiveDemoModal() {
  const { activePreviewTemplate, closeLiveDemo, openCheckout, showToast } = useApp();
  const [deviceViewport, setDeviceViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  
  // Interactive demo states
  const [activeTab, setActiveTab] = useState<string>('all');
  const [cartCount, setCartCount] = useState<number>(0);
  const [reservationBooked, setReservationBooked] = useState<boolean>(false);
  const [bookingDate, setBookingDate] = useState<string>('2026-11-20');
  const [bookingGuests, setBookingGuests] = useState<string>('2 Guests');

  if (!activePreviewTemplate) return null;

  const tpl = activePreviewTemplate;

  const handleAddToCart = (productName: string) => {
    setCartCount(prev => prev + 1);
    showToast(`Added "${productName}" to interactive demo bag! (${cartCount + 1} items)`);
  };

  const handleBookTable = (e: React.FormEvent) => {
    e.preventDefault();
    setReservationBooked(true);
    showToast(`Table reserved at ${tpl.name} for ${bookingGuests} on ${bookingDate}!`);
    setTimeout(() => setReservationBooked(false), 5000);
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#08041a]/95 backdrop-blur-2xl animate-in fade-in duration-200">
      {/* Top Control Bar */}
      <div className="h-16 px-4 sm:px-6 border-b border-[var(--line-strong)] bg-[#0d0830]/90 flex items-center justify-between gap-4">
        {/* Left: Template info */}
        <div className="flex items-center gap-3 min-w-0">
          <span className="logo-orb !w-6 !h-6" />
          <div className="truncate">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-white truncate">{tpl.name}</span>
              <span className="hidden sm:inline-block px-2 py-0.5 rounded text-[10px] font-mono bg-white/10 text-[var(--accent-mint)] border border-white/10">
                Live Interactive Demo
              </span>
            </div>
            <div className="text-[11px] font-mono text-[var(--ink-3)] hidden md:block">
              Category: {tpl.category} · Tech: {tpl.techStack.slice(0, 3).join(', ')}
            </div>
          </div>
        </div>

        {/* Center: Device Viewport Switcher */}
        <div className="hidden md:flex items-center gap-1 p-1 rounded-xl bg-white/5 border border-white/10">
          <button
            onClick={() => setDeviceViewport('desktop')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              deviceViewport === 'desktop'
                ? 'bg-[var(--peri)] text-white shadow-sm'
                : 'text-[var(--ink-2)] hover:text-white'
            }`}
          >
            <Laptop className="w-3.5 h-3.5" />
            <span>Desktop</span>
          </button>
          <button
            onClick={() => setDeviceViewport('tablet')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              deviceViewport === 'tablet'
                ? 'bg-[var(--peri)] text-white shadow-sm'
                : 'text-[var(--ink-2)] hover:text-white'
            }`}
          >
            <Tablet className="w-3.5 h-3.5" />
            <span>Tablet (768px)</span>
          </button>
          <button
            onClick={() => setDeviceViewport('mobile')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              deviceViewport === 'mobile'
                ? 'bg-[var(--peri)] text-white shadow-sm'
                : 'text-[var(--ink-2)] hover:text-white'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Mobile (390px)</span>
          </button>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => {
              closeLiveDemo();
              openCheckout(tpl, 'rental', 'monthly');
            }}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[rgba(120,124,200,0.35)] hover:bg-[rgba(140,144,220,0.45)] border border-[rgba(210,210,255,0.2)] text-white transition-all"
          >
            <span>Rent ${tpl.rentalPriceMonthly}/mo</span>
          </button>

          <button
            onClick={() => {
              closeLiveDemo();
              openCheckout(tpl, 'purchase');
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[var(--peri)] hover:bg-[var(--peri-2)] text-white shadow-md shadow-[var(--peri)]/40 transition-all"
          >
            <span>Purchase ${tpl.purchasePrice}</span>
            <ArrowRight className="w-3 h-3" />
          </button>

          <button
            onClick={closeLiveDemo}
            className="p-1.5 rounded-lg text-[var(--ink-2)] hover:text-white hover:bg-white/10 transition-colors ml-1"
            title="Close Preview"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Sandbox Frame Container */}
      <div className="flex-1 overflow-auto p-2 sm:p-6 flex items-center justify-center bg-[#070318]">
        <div
          className={`h-full transition-all duration-300 rounded-2xl overflow-hidden border border-white/15 shadow-2xl bg-[#0e0836] flex flex-col ${
            deviceViewport === 'desktop'
              ? 'w-full max-w-6xl'
              : deviceViewport === 'tablet'
              ? 'w-[768px] max-w-full'
              : 'w-[390px] max-w-full'
          }`}
        >
          {/* Simulated Browser Bar */}
          <div className="h-10 px-4 bg-[#140c48] border-b border-white/10 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <div className="px-4 py-1 rounded-md bg-white/5 border border-white/10 text-[11px] font-mono text-[var(--ink-2)] max-w-md truncate flex items-center gap-2">
              <ShieldCheck className="w-3 h-3 text-[var(--accent-mint)]" />
              <span>https://{tpl.slug}.nectarline.app</span>
            </div>
            <div className="text-[11px] font-mono text-[var(--ink-3)]">
              {deviceViewport.toUpperCase()}
            </div>
          </div>

          {/* Interactive Simulated Website Content */}
          <div className="flex-1 overflow-y-auto bg-[#0a0524] text-[var(--ink)] flex flex-col">
            {/* 0. LIVE HIGH-END INTERACTIVE 3D & SPATIAL DEMOS */}
            {(tpl.demoType === 'maison-vell' ||
              tpl.demoType === 'offcut' ||
              tpl.demoType === 'offcut-atelier' ||
              tpl.demoType === 'virtual-fit' ||
              tpl.demoType === 'spin-product' ||
              tpl.demoType === 'try-the-look' ||
              tpl.demoType === 'novu-london') && (() => {
              const demoMap: Record<string, { url: string; hint: string }> = {
                'maison-vell': {
                  url: '/demos/maison-vell.html',
                  hint: 'Tương tác 3D: Kéo thả chuột hoặc phím mũi tên ← → để sải bước dàn mẫu'
                },
                'offcut': {
                  url: '/demos/offcut.html',
                  hint: 'Tương tác 3D: Rê chuột sào đồ để xoay -74° sang 0° / Nhấp để nhấc áo xem chi tiết'
                },
                'offcut-atelier': {
                  url: '/demos/offcut-atelier.html',
                  hint: 'Haute Couture 3D: Sào đồ vàng đồng hoàng gia & đặt lịch Private Fitting'
                },
                'virtual-fit': {
                  url: '/demos/virtual-fit.html',
                  hint: 'visionOS Spatial Fit: Vòng cung thẻ kính 3D, quét tia laser scan-line thay đồ'
                },
                'spin-product': {
                  url: '/demos/spin-product.html',
                  hint: '360° Turntable: Kéo chuột xoay mẫu 360 độ, ghim chi tiết áo và bay thẻ vào giỏ hàng'
                },
                'try-the-look': {
                  url: '/demos/try-the-look.html',
                  hint: 'Nike Runway 3D: Vòng xoay người mẫu 3D ring, tự động chuyển 5s, mua trọn bộ đồ'
                },
                'novu-london': {
                  url: '/demos/novu-london.html',
                  hint: 'Digital Couture: Scroll video xoay 360° quanh Fennec Fox 3D, phím Space nhảy Novubar'
                }
              };
              const item = demoMap[tpl.demoType] || { url: '/demos/maison-vell.html', hint: 'Tương tác trực tiếp' };

              return (
                <div className="w-full flex-1 flex flex-col min-h-[560px] bg-black">
                  <iframe
                    src={item.url}
                    title={tpl.name}
                    className="w-full flex-1 border-0 min-h-[500px]"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  />
                  <div className="h-10 px-4 bg-[#0d0728] border-t border-white/10 flex items-center justify-between shrink-0 text-xs">
                    <div className="flex items-center gap-2 text-[var(--ink-2)] min-w-0">
                      <Sparkles className="w-3.5 h-3.5 text-[var(--accent-mint)] shrink-0" />
                      <span className="font-mono text-[11px] truncate">
                        {item.hint}
                      </span>
                    </div>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-white transition-colors text-[11px] font-mono shrink-0 ml-2"
                    >
                      <span>Mở toàn màn hình</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              );
            })()}

            {/* 1. RESTAURANT INTERACTIVE TEMPLATE */}
            {tpl.demoType === 'restaurant' && (
              <div className="min-h-full">
                {/* Hero */}
                <div className="relative h-80 sm:h-96 flex items-center justify-center overflow-hidden">
                  <img
                    src={tpl.previewImage}
                    alt={tpl.name}
                    className="absolute inset-0 w-full h-full object-cover brightness-50"
                  />
                  <div className="relative z-10 text-center px-4 max-w-xl">
                    <span className="text-xs font-mono uppercase tracking-widest text-[#ffc27a] mb-2 block">
                      Seasonal Tasting & Gastronomy
                    </span>
                    <h1 className="text-3xl sm:text-5xl font-serif italic text-white mb-3">
                      {tpl.name}
                    </h1>
                    <p className="text-xs sm:text-sm text-gray-200 mb-6 font-light">
                      {tpl.tagline}
                    </p>
                    <a
                      href="#book-table"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-[#ffc27a] text-black hover:bg-amber-300 transition-colors shadow-lg"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      Reserve a Table Tonight
                    </a>
                  </div>
                </div>

                {/* Interactive Menu Tabs */}
                <div className="p-6 sm:p-10 max-w-4xl mx-auto">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                    <div>
                      <h2 className="text-xl font-semibold">Tasting Course & Cellar</h2>
                      <p className="text-xs text-[var(--ink-3)]">Click items to inspect seasonal composition</p>
                    </div>
                    <div className="flex gap-2">
                      {['Tasting', 'Chef Signature', 'Wine Pairing'].map((tab) => (
                        <button
                          key={tab}
                          onClick={() => setActiveTab(tab)}
                          className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                            activeTab === tab
                              ? 'bg-[#ffc27a]/20 text-[#ffc27a] border border-[#ffc27a]/30'
                              : 'text-[var(--ink-2)] hover:bg-white/5'
                          }`}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { name: 'Hokkaido Scallop & Shiso Yuzu', price: '$36', desc: 'Charred dashi gelee, imperial caviar, finger lime pearls.' },
                      { name: 'Miyazaki A5 Wagyu Tenderloin', price: '$85', desc: 'Smoked binchotan charcoal, black truffle reduction.' },
                      { name: 'Wild Sea Urchin & Roasted Soba', price: '$42', desc: 'Fresh uni emulsion, brown butter crisps, mountain pepper.' },
                      { name: 'Matcha Blossom Choux & Gold', price: '$24', desc: 'Ceremonial grade Uji matcha ganache, raspberry dust.' }
                    ].map((item, idx) => (
                      <div key={idx} className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-[#ffc27a]/40 transition-colors">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-white">{item.name}</span>
                          <span className="text-xs font-mono text-[#ffc27a] font-semibold">{item.price}</span>
                        </div>
                        <p className="text-xs text-[var(--ink-3)]">{item.desc}</p>
                      </div>
                    ))}
                  </div>

                  {/* Interactive Booking Component */}
                  <div id="book-table" className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-amber-950/30 to-purple-950/30 border border-amber-500/20">
                    <h3 className="text-lg font-serif italic text-white mb-2">
                      Online Table Reservation Engine
                    </h3>
                    <p className="text-xs text-[var(--ink-3)] mb-4">
                      Try booking below — this live demo demonstrates real form handling & guest flow!
                    </p>

                    {reservationBooked ? (
                      <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 shrink-0" />
                        <span>Reservation confirmed for {bookingGuests} on {bookingDate}! A confirmation SMS has been dispatched.</span>
                      </div>
                    ) : (
                      <form onSubmit={handleBookTable} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="text-[11px] text-[var(--ink-3)] block mb-1">Date</label>
                          <input
                            type="date"
                            value={bookingDate}
                            onChange={(e) => setBookingDate(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/15 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] text-[var(--ink-3)] block mb-1">Party Size</label>
                          <select
                            value={bookingGuests}
                            onChange={(e) => setBookingGuests(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/15 text-xs text-white"
                          >
                            <option>2 Guests</option>
                            <option>4 Guests</option>
                            <option>6 Guests (Private Room)</option>
                            <option>8+ Guests</option>
                          </select>
                        </div>
                        <div className="flex items-end">
                          <button
                            type="submit"
                            className="w-full h-9 px-4 rounded-lg bg-[#ffc27a] text-black font-semibold text-xs hover:bg-amber-300 transition-colors"
                          >
                            Confirm Reservation
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* 2. E-COMMERCE INTERACTIVE TEMPLATE */}
            {tpl.demoType === 'ecommerce' && (
              <div className="min-h-full p-6 sm:p-10">
                {/* Header */}
                <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-8">
                  <span className="text-xl font-serif italic text-white tracking-wider">{tpl.name}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-[var(--ink-2)]">Lookbook 2026</span>
                    <div className="relative cursor-pointer p-2 rounded-lg bg-white/10 text-white">
                      <ShoppingBag className="w-4 h-4" />
                      {cartCount > 0 && (
                        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#ff8fd8] text-black text-[10px] font-bold flex items-center justify-center">
                          {cartCount}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {[
                    { id: '1', name: 'Atelier Silk Trench Overcoat', price: '$890', img: tpl.galleryImages[0] || tpl.previewImage },
                    { id: '2', name: 'Cashmere Monolith Knit', price: '$420', img: tpl.galleryImages[1] || tpl.previewImage },
                    { id: '3', name: 'Brutalist Silver Choker', price: '$260', img: tpl.galleryImages[2] || tpl.previewImage }
                  ].map((product) => (
                    <div key={product.id} className="group rounded-xl overflow-hidden bg-white/5 border border-white/10 flex flex-col">
                      <div className="aspect-[4/5] relative overflow-hidden bg-black/40">
                        <img
                          src={product.img}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-4 flex flex-col justify-between flex-1">
                        <div>
                          <h4 className="text-sm font-medium text-white mb-1">{product.name}</h4>
                          <span className="text-xs font-mono text-[#ff8fd8]">{product.price}</span>
                        </div>
                        <button
                          onClick={() => handleAddToCart(product.name)}
                          className="mt-4 w-full py-2 rounded-lg bg-white/10 hover:bg-[#ff8fd8] hover:text-black text-xs font-medium text-white transition-colors flex items-center justify-center gap-2"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Add to Bag</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {cartCount > 0 && (
                  <div className="mt-8 p-4 rounded-xl bg-pink-950/30 border border-pink-500/30 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Sparkles className="w-5 h-5 text-[#ff8fd8]" />
                      <span className="text-xs text-white">
                        You have <strong>{cartCount} items</strong> in your shopping bag. Ready to deploy your own shop?
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        closeLiveDemo();
                        openCheckout(tpl, 'rental', 'monthly');
                      }}
                      className="px-4 py-1.5 rounded-lg bg-[#ff8fd8] text-black text-xs font-semibold hover:bg-pink-300"
                    >
                      Rent This Store ($99/mo)
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* 3. CORPORATE / VC / SAAS INTERACTIVE TEMPLATE */}
            {(tpl.demoType === 'corporate' || tpl.demoType === 'saas' || tpl.demoType === 'portfolio' || tpl.demoType === 'hotel' || tpl.demoType === 'beauty' || tpl.demoType === 'realestate') && (
              <div className="min-h-full p-6 sm:p-10">
                {/* Hero Showcase */}
                <div className="flex flex-col sm:flex-row items-center gap-6 pb-8 border-b border-white/10 mb-8">
                  <div className="w-full sm:w-1/2 aspect-video rounded-xl overflow-hidden border border-white/10">
                    <img
                      src={tpl.previewImage}
                      alt={tpl.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="w-full sm:w-1/2">
                    <span className="text-xs font-mono uppercase tracking-widest text-[var(--peri-2)] mb-1 block">
                      {tpl.category} Architecture
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-serif italic text-white mb-2">
                      {tpl.name}
                    </h2>
                    <p className="text-xs sm:text-sm text-[var(--ink-2)] mb-4">
                      {tpl.fullDescription}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {tpl.features.slice(0, 4).map((feat, i) => (
                        <span key={i} className="px-2.5 py-1 rounded text-[11px] font-mono bg-white/5 border border-white/10 text-[var(--ink-2)]">
                          ✓ {feat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Included Pages Interactive Matrix */}
                <div className="mb-8">
                  <h3 className="text-sm font-mono uppercase tracking-wider text-[var(--ink-3)] mb-4">
                    Included Architectural Routes:
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {tpl.includedPages.map((page, idx) => (
                      <div key={idx} className="p-3 rounded-lg bg-white/5 border border-white/10 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[var(--accent-mint)] shrink-0" />
                        <span className="text-xs font-medium text-white">{page}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack Bar */}
                <div className="p-4 rounded-xl bg-purple-950/20 border border-[var(--line)] flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-mono text-[var(--ink-3)] block mb-1">
                      Engineered Tech Stack
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {tpl.techStack.map((tech, i) => (
                        <span key={i} className="text-xs font-mono text-[var(--accent-mint)]">
                          #{tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        closeLiveDemo();
                        openCheckout(tpl, 'rental', 'monthly');
                      }}
                      className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-medium text-white border border-white/15"
                    >
                      Rent ${tpl.rentalPriceMonthly}/mo
                    </button>
                    <button
                      onClick={() => {
                        closeLiveDemo();
                        openCheckout(tpl, 'purchase');
                      }}
                      className="px-4 py-2 rounded-lg bg-[var(--peri)] hover:bg-[var(--peri-2)] text-xs font-semibold text-white shadow-lg"
                    >
                      Instant Purchase ${tpl.purchasePrice}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
