'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Layers, Code2, ShoppingBag, Zap, Sparkles, 
  CheckCircle2, ArrowRight, Shield, Clock, TrendingUp 
} from 'lucide-react';

export default function ServicesPage() {
  // Interactive ROI Calculator State
  const [calcTier, setCalcTier] = useState<'starter' | 'business' | 'enterprise'>('business');
  const [calcMonths, setCalcMonths] = useState<number>(12);

  const agencyCost = calcTier === 'starter' ? 12000 : calcTier === 'business' ? 24000 : 45000;
  const inHouseCost = calcTier === 'starter' ? 35000 : calcTier === 'business' ? 65000 : 120000;
  const nectarlineRental = (calcTier === 'starter' ? 59 : calcTier === 'business' ? 99 : 199) * calcMonths;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-20">
      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="chip-base text-[var(--peri-2)]">
          STUDIO CAPABILITIES & ARCHITECTURE
        </div>
        <h1 className="text-4xl sm:text-6xl font-light tracking-tight text-white leading-tight">
          Engineering the next era of{' '}
          <span className="serif-italic text-[var(--peri-2)]">digital presence.</span>
        </h1>
        <p className="text-base text-[var(--ink-2)] font-light leading-relaxed">
          From turnkey monthly website rentals to bespoke WebGL e-commerce flagship architectures, Nectarline provides the end-to-end craft your brand needs.
        </p>
      </div>

      {/* 5 Core Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Service 1: Website Rental */}
        <div id="rental" className="p-8 rounded-3xl glass-surface border border-[var(--line-strong)] flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[var(--peri)]/20 border border-[var(--peri)]/40 flex items-center justify-center text-[var(--peri-2)]">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-light text-white">Managed Website Rental</h3>
            <p className="text-xs sm:text-sm text-[var(--ink-2)] leading-relaxed">
              Launch in under 48 hours with zero capital lock-in. We handle continuous high-availability cloud hosting, SSL, daily database backups, and monthly content maintenance.
            </p>
          </div>

          <div className="space-y-3 pt-4 border-t border-[var(--line)]">
            <div className="text-xs font-mono text-[var(--accent-mint)]">Starting at $49/month</div>
            <Link href="/explore" className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--peri-2)] hover:text-white">
              <span>View Rental Templates</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Service 2: Bespoke Engineering */}
        <div className="p-8 rounded-3xl glass-surface border border-[var(--line-strong)] flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#ff8fd8]/20 border border-[#ff8fd8]/40 flex items-center justify-center text-[#ff8fd8]">
              <Code2 className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-light text-white">Bespoke Web Development</h3>
            <p className="text-xs sm:text-sm text-[var(--ink-2)] leading-relaxed">
              Custom-built using Next.js 15, TypeScript, Tailwind CSS, and Framer Motion. Engineered for institutional private equity, luxury ateliers, and fast-growing tech ventures.
            </p>
          </div>

          <div className="space-y-3 pt-4 border-t border-[var(--line)]">
            <div className="text-xs font-mono text-[#ff8fd8]">Art-Directed Milestones</div>
            <Link href="/custom-design" className="inline-flex items-center gap-1.5 text-xs font-medium text-[#ff8fd8] hover:text-white">
              <span>Commission Custom Project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Service 3: Headless E-Commerce */}
        <div id="ecommerce" className="p-8 rounded-3xl glass-surface border border-[var(--line-strong)] flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#ffc27a]/20 border border-[#ffc27a]/40 flex items-center justify-center text-[#ffc27a]">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-light text-white">Headless E-Commerce</h3>
            <p className="text-xs sm:text-sm text-[var(--ink-2)] leading-relaxed">
              High-converting digital storefronts built on Shopify Storefront API and Stripe Elements. Features custom slide-out bags, multi-currency localization, and sub-second page transitions.
            </p>
          </div>

          <div className="space-y-3 pt-4 border-t border-[var(--line)]">
            <div className="text-xs font-mono text-[#ffc27a]">Global Checkout Ready</div>
            <Link href="/explore?cat=E-commerce" className="inline-flex items-center gap-1.5 text-xs font-medium text-[#ffc27a] hover:text-white">
              <span>Explore E-Commerce Blueprints</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Service 4: Speed & SEO Curation */}
        <div id="speed" className="p-8 rounded-3xl glass-surface border border-[var(--line-strong)] flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[var(--accent-mint)]/20 border border-[var(--accent-mint)]/40 flex items-center justify-center text-[var(--accent-mint)]">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-light text-white">Speed & Programmatic SEO</h3>
            <p className="text-xs sm:text-sm text-[var(--ink-2)] leading-relaxed">
              Obsessive performance tuning achieving 98+ Google Lighthouse scores across Core Web Vitals, automated OpenGraph cards, structured schema markup, and rapid indexation.
            </p>
          </div>

          <div className="space-y-3 pt-4 border-t border-[var(--line)]">
            <div className="text-xs font-mono text-[var(--accent-mint)]">Sub-50ms Global Edge</div>
            <span className="text-xs font-mono text-[var(--ink-3)]">Included in all plans</span>
          </div>
        </div>

        {/* Service 5: Brand Identity & Motion */}
        <div className="p-8 rounded-3xl glass-surface border border-[var(--line-strong)] flex flex-col justify-between space-y-6 md:col-span-2 lg:col-span-2">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[var(--accent-cyan)]/20 border border-[var(--accent-cyan)]/40 flex items-center justify-center text-[var(--accent-cyan)]">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-light text-white">Interactive Motion & Brand Identity</h3>
            <p className="text-xs sm:text-sm text-[var(--ink-2)] leading-relaxed max-w-xl">
              We design distinctive visual design systems, bespoke 3D GLB/Three.js assets, delicate water ripple shaders, and dynamic typographic hierarchy that sets your business completely apart from generic templates.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--line)]">
            <div className="flex items-center gap-6 text-xs font-mono text-[var(--ink-3)]">
              <span>✓ Three.js 3D Models</span>
              <span>✓ Canvas Fluid Physics</span>
              <span>✓ Custom Typefoundry Pairing</span>
            </div>
            <Link href="/custom-design" className="btn-primary !h-10 !text-xs">
              <span>Commission Motion Suite</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* INTERACTIVE COMPARISON / ROI CALCULATOR */}
      <div className="p-8 sm:p-12 rounded-3xl glass-surface border border-[var(--line-strong)] space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--line)] pb-6">
          <div>
            <span className="chip-base text-[var(--accent-mint)]">FINANCIAL EFFICIENCY</span>
            <h2 className="text-3xl font-light text-white mt-1">
              Compare Your Investment: Rental vs Traditional Agency
            </h2>
            <p className="text-xs sm:text-sm text-[var(--ink-2)] mt-1">
              See how much your business saves over a 12-month timeline with Nectarline's transparent studio model.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {(['starter', 'business', 'enterprise'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setCalcTier(t)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono uppercase transition-colors ${
                  calcTier === t
                    ? 'bg-[var(--peri)] text-white shadow-md font-semibold'
                    : 'bg-white/5 text-[var(--ink-3)] hover:text-white'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Traditional Agency */}
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4">
            <span className="text-xs font-mono text-[var(--ink-3)] uppercase">Traditional Dev Agency</span>
            <div className="text-3xl font-mono text-white">${agencyCost.toLocaleString()}</div>
            <p className="text-xs text-[var(--ink-2)]">
              Heavy upfront retainer, 3-5 month delivery backlog, billable hourly fees for minor content updates.
            </p>
            <div className="text-xs text-red-400 font-mono">High capital risk</div>
          </div>

          {/* Hiring In-House Freelancers */}
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4">
            <span className="text-xs font-mono text-[var(--ink-3)] uppercase">In-House Staffing / Freelance</span>
            <div className="text-3xl font-mono text-white">${inHouseCost.toLocaleString()}</div>
            <p className="text-xs text-[var(--ink-2)]">
              Ongoing monthly salary or contractor fees, server maintenance overhead, management burden.
            </p>
            <div className="text-xs text-amber-400 font-mono">Recurring fixed payroll</div>
          </div>

          {/* Nectarline Studio */}
          <div className="p-6 rounded-2xl bg-[var(--peri)]/15 border-2 border-[var(--peri)] space-y-4 relative">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-[var(--peri-2)] font-semibold uppercase">
                Nectarline Rental (12 mo)
              </span>
              <span className="text-[10px] font-mono text-[var(--accent-mint)] px-2 py-0.5 rounded bg-[var(--accent-mint)]/20">
                RECOMMENDED
              </span>
            </div>
            <div className="text-3xl font-mono font-bold text-white">${nectarlineRental.toLocaleString()}</div>
            <p className="text-xs text-[var(--ink-2)]">
              Ready in 48 hours, fully managed global infrastructure, zero maintenance headache, cancel or own anytime.
            </p>
            <div className="text-xs text-[var(--accent-mint)] font-mono font-medium">
              Saves up to ${(agencyCost - nectarlineRental).toLocaleString()} in year 1
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
