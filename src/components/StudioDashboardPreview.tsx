'use client';

import React, { useState } from 'react';
import { Search, Plus, ArrowUpRight, CheckCircle2, TrendingUp, Monitor, Eye } from 'lucide-react';

export default function StudioDashboardPreview() {
  const [activeRange, setActiveRange] = useState<'7D' | '30D' | '90D'>('30D');

  return (
    <div className="w-full max-w-6xl mx-auto rounded-2xl glass-surface border border-[var(--line-strong)] shadow-2xl overflow-hidden text-[var(--ink)]">
      {/* Top Highlight Line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[rgba(200,180,255,0.7)] to-transparent" />

      {/* Window Header */}
      <div className="h-14 px-4 sm:px-6 bg-[#180e46]/90 border-b border-[var(--line)] flex items-center justify-between gap-4">
        {/* Left: Mini brand & breadcrumbs */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="logo-orb !w-5 !h-5" />
            <span className="text-xs font-semibold tracking-tight text-white hidden sm:inline">
              Nectarline
            </span>
          </div>
          <span className="text-[var(--ink-3)] text-xs">/</span>
          <span className="text-xs font-mono text-[var(--ink-2)] truncate">
            Workspace / <strong className="text-white">Active Curated Deals</strong>
          </span>
        </div>

        {/* Center: Search input */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[rgba(170,150,255,0.07)] border border-[rgba(190,170,255,0.12)] w-64">
          <Search className="w-3.5 h-3.5 text-[var(--ink-3)]" />
          <span className="text-xs text-[var(--ink-3)]">Search deals, domains...</span>
          <span className="ml-auto text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-[var(--ink-3)]">
            ⌘K
          </span>
        </div>

        {/* Right: Live indicator & user */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-[rgba(80,220,160,0.1)] border border-[rgba(80,220,160,0.2)]">
            <span className="live-dot" />
            <span className="text-[11px] font-mono text-[var(--accent-mint)]">Live PMP Engine</span>
          </div>
          <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#7a5cff] to-[#c070ff] flex items-center justify-center text-[10px] font-semibold text-white">
            PM
          </div>
        </div>
      </div>

      {/* Main Dashboard Body */}
      <div className="p-4 sm:p-6 lg:p-8 space-y-6 bg-[#0f0834]/80">
        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h3 className="text-xl sm:text-2xl font-light tracking-tight text-white">
                Deal Performance & Yield
              </h3>
              <span className="chip-base chip-up">
                ▲ 18.4% vs last period
              </span>
            </div>
            <p className="text-xs text-[var(--ink-3)] mt-1">
              Real-time programmatic supply packaging and curated publisher yield metrics.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex p-1 rounded-lg bg-[rgba(170,150,255,0.07)] border border-[rgba(190,170,255,0.1)]">
              {(['7D', '30D', '90D'] as const).map((period) => (
                <button
                  key={period}
                  onClick={() => setActiveRange(period)}
                  className={`px-3 py-1 rounded-md text-xs font-mono transition-colors ${
                    activeRange === period
                      ? 'bg-white/10 text-white font-medium'
                      : 'text-[var(--ink-3)] hover:text-white'
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>

            <button className="h-8 px-3.5 rounded-lg bg-[var(--peri)] hover:bg-[var(--peri-2)] text-white text-xs font-medium flex items-center gap-1.5 transition-colors">
              <Plus className="w-3.5 h-3.5" />
              <span>New Package</span>
            </button>
          </div>
        </div>

        {/* 4 KPI Tiles with Deterministic Sparklines */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {/* Tile 1 */}
          <div className="p-4 rounded-xl bg-[rgba(70,52,160,0.22)] border border-[rgba(190,170,255,0.1)] flex flex-col justify-between">
            <span className="text-xs font-mono text-[var(--ink-3)]">Curated Spend</span>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-2xl font-light text-white">$184.2K</span>
              <span className="chip-base chip-up text-[10px]">+12%</span>
            </div>
            {/* Sparkline SVG */}
            <svg viewBox="0 0 200 30" className="w-full h-8 mt-3 overflow-visible">
              <path
                d="M0,24 Q30,18 60,20 T120,12 T170,6 T200,4"
                fill="none"
                stroke="#9b8cff"
                strokeWidth="2"
              />
              <path
                d="M0,24 Q30,18 60,20 T120,12 T170,6 T200,4 L200,30 L0,30 Z"
                fill="url(#spendGrad)"
                opacity="0.3"
              />
              <defs>
                <linearGradient id="spendGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#9b8cff" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#9b8cff" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Tile 2 */}
          <div className="p-4 rounded-xl bg-[rgba(70,52,160,0.22)] border border-[rgba(190,170,255,0.1)] flex flex-col justify-between">
            <span className="text-xs font-mono text-[var(--ink-3)]">Win Rate</span>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-2xl font-light text-white">29.6%</span>
              <span className="chip-base chip-pink text-[10px]">+3.1pt</span>
            </div>
            <svg viewBox="0 0 200 30" className="w-full h-8 mt-3 overflow-visible">
              <path
                d="M0,26 Q40,24 80,18 T140,14 T200,8"
                fill="none"
                stroke="#ff8fd8"
                strokeWidth="2"
              />
              <path
                d="M0,26 Q40,24 80,18 T140,14 T200,8 L200,30 L0,30 Z"
                fill="url(#winGrad)"
                opacity="0.3"
              />
              <defs>
                <linearGradient id="winGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ff8fd8" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#ff8fd8" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Tile 3 */}
          <div className="p-4 rounded-xl bg-[rgba(70,52,160,0.22)] border border-[rgba(190,170,255,0.1)] flex flex-col justify-between">
            <span className="text-xs font-mono text-[var(--ink-3)]">Average eCPM</span>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-2xl font-light text-white">$9.42</span>
              <span className="chip-base chip-cyan text-[10px]">−4% (Yield Opt)</span>
            </div>
            <svg viewBox="0 0 200 30" className="w-full h-8 mt-3 overflow-visible">
              <path
                d="M0,8 Q50,12 100,16 T160,20 T200,24"
                fill="none"
                stroke="#7fd6ff"
                strokeWidth="2"
              />
            </svg>
          </div>

          {/* Tile 4 */}
          <div className="p-4 rounded-xl bg-[rgba(70,52,160,0.22)] border border-[rgba(190,170,255,0.1)] flex flex-col justify-between">
            <span className="text-xs font-mono text-[var(--ink-3)]">Active Deals</span>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-2xl font-light text-white">24</span>
              <span className="chip-base chip-up text-[10px]">+5 Live</span>
            </div>
            <svg viewBox="0 0 200 30" className="w-full h-8 mt-3 overflow-visible">
              <path
                d="M0,28 Q30,22 80,14 T140,8 T200,2"
                fill="none"
                stroke="#7cf0bd"
                strokeWidth="2"
              />
            </svg>
          </div>
        </div>

        {/* Charts Split Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Main Area Chart (2 Cols) */}
          <div className="lg:col-span-2 p-5 rounded-xl bg-[rgba(70,52,160,0.18)] border border-[rgba(190,170,255,0.08)]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-[var(--ink-2)]">Spend & Win Rate Trajectory</span>
              <div className="flex items-center gap-4 text-xs font-mono text-[var(--ink-3)]">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#9b8cff]" /> Spend ($)
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#ff8fd8]" /> Win Rate (%)
                </span>
              </div>
            </div>

            {/* SVG Area Chart */}
            <div className="h-44 sm:h-52 w-full relative">
              <svg viewBox="0 0 600 190" className="w-full h-full" preserveAspectRatio="none">
                {/* Horizontal gridlines */}
                {[12, 53, 95, 136, 178].map((y, idx) => (
                  <line
                    key={idx}
                    x1="0"
                    y1={y}
                    x2="600"
                    y2={y}
                    stroke="rgba(190,170,255,0.08)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                ))}

                {/* Spend Curve */}
                <path
                  d="M0,160 C100,140 180,150 250,90 C320,30 400,60 500,30 L600,20 L600,190 L0,190 Z"
                  fill="url(#areaSpendGrad)"
                />
                <path
                  d="M0,160 C100,140 180,150 250,90 C320,30 400,60 500,30 L600,20"
                  fill="none"
                  stroke="#9b8cff"
                  strokeWidth="2.5"
                />

                {/* Win Rate Curve */}
                <path
                  d="M0,140 C120,130 200,110 300,100 C400,90 480,75 600,60"
                  fill="none"
                  stroke="#ff8fd8"
                  strokeWidth="2"
                  strokeDasharray="2 0"
                />

                {/* Marker at point 22 */}
                <line x1="450" y1="12" x2="450" y2="190" stroke="rgba(220,210,255,0.25)" strokeDasharray="3 3" />
                <circle cx="450" cy="40" r="5" fill="#1a1150" stroke="#b9adff" strokeWidth="2" />

                <defs>
                  <linearGradient id="areaSpendGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#9b8cff" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#9b8cff" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>

          {/* Format Mix (1 Col) */}
          <div className="p-5 rounded-xl bg-[rgba(70,52,160,0.18)] border border-[rgba(190,170,255,0.08)] flex flex-col justify-between">
            <span className="text-sm font-medium text-[var(--ink-2)]">Channel Inventory Mix</span>
            
            <div className="space-y-3.5 my-auto py-2">
              {[
                { label: 'Connected TV (CTV)', pct: 38, color: '#9b8cff' },
                { label: 'Display & Native', pct: 27, color: '#7fd6ff' },
                { label: 'Online Video (OLV)', pct: 19, color: '#ff8fd8' },
                { label: 'Digital Audio', pct: 10, color: '#ffc27a' },
                { label: 'Programmatic DOOH', pct: 6, color: '#7cf0bd' },
              ].map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[var(--ink-2)]">{item.label}</span>
                    <span className="font-mono text-[var(--ink-3)]">{item.pct}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[rgba(190,170,255,0.08)] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-1000"
                      style={{
                        width: `${(item.pct / 38) * 100}%`,
                        backgroundColor: item.color
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="text-[11px] font-mono text-[var(--ink-3)] pt-2 border-t border-white/5 flex items-center justify-between">
              <span>Deal Sync Active</span>
              <span className="text-[var(--accent-mint)]">99.9% Fill</span>
            </div>
          </div>
        </div>

        {/* Live Deals Table */}
        <div className="rounded-xl border border-[rgba(190,170,255,0.08)] overflow-hidden">
          <div className="grid grid-cols-5 p-3 bg-[rgba(70,52,160,0.25)] text-[11px] font-mono uppercase tracking-wider text-[var(--ink-3)]">
            <span className="col-span-2">Curated Deal Package</span>
            <span>Channel</span>
            <span>Floor Rate</span>
            <span>Status</span>
          </div>

          {[
            { name: 'Spring Streaming Premium Pack', channel: 'CTV', floor: '$18.50', status: 'Live', id: 'deal-01' },
            { name: 'Pondside In-Market Auto Enthusiast', channel: 'Display', floor: '$4.80', status: 'Live', id: 'deal-02' },
            { name: 'Quiet Hours Deep Focus Audio', channel: 'Audio', floor: '$6.20', status: 'Forecasting', id: 'deal-03' },
          ].map((deal) => (
            <div
              key={deal.id}
              className="grid grid-cols-5 p-3.5 border-t border-[rgba(190,170,255,0.07)] text-xs text-[var(--ink-2)] hover:bg-white/5 transition-colors items-center"
            >
              <div className="col-span-2 font-medium text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[var(--peri-2)]" />
                <span>{deal.name}</span>
              </div>
              <span className="font-mono text-xs">{deal.channel}</span>
              <span className="font-mono text-xs text-white">{deal.floor}</span>
              <div>
                {deal.status === 'Live' ? (
                  <span className="chip-base chip-up text-[10px]">
                    <span className="live-dot !w-1.5 !h-1.5" /> Live
                  </span>
                ) : (
                  <span className="chip-base text-[10px]">
                    Forecasting
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
