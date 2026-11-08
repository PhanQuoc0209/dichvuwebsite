'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { 
  Sparkles, CheckCircle2, ArrowRight, Upload, 
  Layers, Shield, Clock, DollarSign, FileText, Check 
} from 'lucide-react';

const INDUSTRIES = [
  'Financial Services & VC',
  'Gastronomy & Restaurant',
  'Fashion & Haute E-Commerce',
  'Health & Aesthetic Medicine',
  'Hospitality & Resorts',
  'Architecture & Real Estate',
  'DeepTech & AI Infrastructure',
  'Creative Agency & Design Studio',
  'Education & Academy'
];

const WEBSITE_TYPES = [
  'High-End Corporate & Investor Relations',
  'Artisanal Restaurant & Table Reservation',
  'Luxury Headless E-Commerce (Stripe / Shopify)',
  'Medical Spa & Treatment Booking',
  'Boutique Hotel & Villa Reservation',
  'Architectural Brokerage & Exclusive Listings',
  'Bespoke Portfolio & Motion Design Reel',
  'SaaS Launch Platform & Developer Documentation'
];

const FEATURES_LIST = [
  'Interactive 3D / WebGL / Canvas Water Effects',
  'Encrypted Client / Investor Data Room',
  'Online Booking & Calendar Scheduling Engine',
  'Headless Multi-currency Checkout (Stripe)',
  'CMS for Dynamic Blog, News & Journal',
  'Multi-lingual Localization (EN, JP, FR, DE)',
  'Custom Member / Client Portal with Auth',
  'Automated CRM & Newsletter Sync (HubSpot / Klaviyo)',
  'High-Speed CDN & 99.99% Uptime Guarantee'
];

const DESIGN_STYLES = [
  { id: 'nectarline', name: 'Nectarline Dusk Glassmorphism', desc: 'Deep violet, ethereal water ripples, lilac crystal accents.' },
  { id: 'minimal-editorial', name: 'Bold Minimalist Editorial', desc: 'Generous whitespace, striking typography, high-contrast imagery.' },
  { id: 'cyber-luxury', name: 'Cyber-Clean Tech Luxury', desc: 'Precision borders, dark mode, futuristic glowing badges.' },
  { id: 'serene-warm', name: 'Warm Sensorial Organic', desc: 'Earthy cream tones, soft shadows, warm terracotta accents.' }
];

const BUDGET_RANGES = [
  '$3,000 – $5,000 (Streamlined Launch)',
  '$5,000 – $8,000 (Standard Bespoke)',
  '$8,000 – $15,000 (Advanced Interactive)',
  '$15,000+ (Enterprise Architecture)'
];

const TIMELINES = [
  'Rapid Sprint (2 – 3 Weeks)',
  'Standard Delivery (3 – 5 Weeks)',
  'Comprehensive Production (6 – 8 Weeks)'
];

export function CustomDesignContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const baseTplId = searchParams.get('base');

  const { currentUser, submitProjectRequest, templates } = useApp();
  const baseTemplate = templates.find(t => t.id === baseTplId);

  const [clientName, setClientName] = useState(currentUser.name || '');
  const [clientEmail, setClientEmail] = useState(currentUser.email || '');
  const [companyName, setCompanyName] = useState(currentUser.company || '');
  const [industry, setIndustry] = useState(INDUSTRIES[0]);
  const [websiteType, setWebsiteType] = useState(
    baseTemplate ? baseTemplate.name : WEBSITE_TYPES[0]
  );
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    'Interactive 3D / WebGL / Canvas Water Effects',
    'High-Speed CDN & 99.99% Uptime Guarantee'
  ]);
  const [designStyle, setDesignStyle] = useState(DESIGN_STYLES[0].name);
  const [budgetRange, setBudgetRange] = useState(BUDGET_RANGES[1]);
  const [timeline, setTimeline] = useState(TIMELINES[1]);
  const [referenceLinks, setReferenceLinks] = useState(
    baseTemplate ? `Based on template: ${baseTemplate.name}` : ''
  );
  const [notes, setNotes] = useState('');
  
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleFeature = (feat: string) => {
    setSelectedFeatures(prev =>
      prev.includes(feat) ? prev.filter(f => f !== feat) : [...prev, feat]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const newProjectId = submitProjectRequest({
        clientName,
        clientEmail,
        companyName,
        industry,
        websiteType,
        features: selectedFeatures,
        designStyle,
        budgetRange,
        timeline,
        referenceLinks,
        notes
      });

      setIsSubmitting(false);
      setSubmittedId(newProjectId);
    }, 1000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="chip-base text-[var(--accent-pink)]">
          BESPOKE DIGITAL COMMISSION
        </div>
        <h1 className="text-4xl sm:text-6xl font-light tracking-tight text-white leading-tight">
          Have something <br />
          <span className="serif-italic text-[#ff8fd8]">different</span> in mind?
        </h1>
        <p className="text-sm sm:text-base text-[var(--ink-2)] font-light leading-relaxed">
          Commission a tailor-made digital experience. Our lead architects review every brief and deliver a structured quotation and milestone roadmap within 24 hours.
        </p>
      </div>

      {submittedId ? (
        <div className="p-8 sm:p-14 rounded-3xl glass-surface border border-[var(--accent-mint)]/40 shadow-2xl text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-[var(--accent-mint)]/20 border border-[var(--accent-mint)]/40 flex items-center justify-center text-[var(--accent-mint)] mx-auto">
            <CheckCircle2 className="w-10 h-10 animate-pulse" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-mono text-[var(--accent-mint)] uppercase tracking-wider">
              Project Brief Registered
            </span>
            <h2 className="text-3xl font-light text-white">
              Thank you, {clientName}!
            </h2>
            <p className="text-sm text-[var(--ink-2)] max-w-md mx-auto">
              Your inquiry code is <strong className="font-mono text-white">{submittedId}</strong>. We have dispatched a confirmation email to <strong className="text-white">{clientEmail}</strong>.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white/5 border border-white/10 max-w-md mx-auto text-left text-xs font-mono text-[var(--ink-2)] space-y-1">
            <div><strong>Company:</strong> {companyName}</div>
            <div><strong>Target Scope:</strong> {websiteType}</div>
            <div><strong>Est. Budget:</strong> {budgetRange}</div>
            <div><strong>Status:</strong> <span className="text-[var(--accent-mint)]">Submitted (Under Studio Review)</span></div>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link href="/dashboard" className="btn-primary">
              <span>Track in Customer Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              onClick={() => setSubmittedId(null)}
              className="btn-ghost"
            >
              Submit Another Brief
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-10">
          {/* STEP 1: CLIENT & COMPANY INFORMATION */}
          <div className="p-6 sm:p-8 rounded-3xl glass-card border border-[var(--line)] space-y-6">
            <div className="flex items-center gap-3 border-b border-[var(--line)] pb-4">
              <span className="text-xs font-mono text-[var(--peri-2)] font-bold">01</span>
              <h3 className="text-lg font-medium text-white">Client & Organization Profile</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-mono uppercase text-[var(--ink-3)] block mb-1.5">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g. Alex Rivera"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white focus:border-[var(--peri)] focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-mono uppercase text-[var(--ink-3)] block mb-1.5">
                  Corporate Email *
                </label>
                <input
                  type="email"
                  required
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="e.g. alex@riveracapital.co"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white focus:border-[var(--peri)] focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-mono uppercase text-[var(--ink-3)] block mb-1.5">
                  Business / Brand Name *
                </label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Solis Capital Partners"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white focus:border-[var(--peri)] focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-mono uppercase text-[var(--ink-3)] block mb-1.5">
                  Industry Vertical
                </label>
                <select
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#140c48] border border-white/15 text-sm text-white focus:border-[var(--peri)] focus:outline-none"
                >
                  {INDUSTRIES.map((ind, i) => (
                    <option key={i} value={ind}>{ind}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* STEP 2: WEBSITE SCOPE & TYPE */}
          <div className="p-6 sm:p-8 rounded-3xl glass-card border border-[var(--line)] space-y-6">
            <div className="flex items-center gap-3 border-b border-[var(--line)] pb-4">
              <span className="text-xs font-mono text-[var(--peri-2)] font-bold">02</span>
              <h3 className="text-lg font-medium text-white">Project Scope & Website Type</h3>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-mono uppercase text-[var(--ink-3)] block">
                Primary Architecture Type
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {WEBSITE_TYPES.map((type, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setWebsiteType(type)}
                    className={`p-3 rounded-xl text-left text-xs transition-all border ${
                      websiteType === type
                        ? 'bg-[var(--peri)]/20 border-[var(--peri)] text-white font-medium shadow-md'
                        : 'bg-white/5 border-white/10 text-[var(--ink-2)] hover:bg-white/10'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* STEP 3: DESIRED FUNCTIONALITY & FEATURES */}
          <div className="p-6 sm:p-8 rounded-3xl glass-card border border-[var(--line)] space-y-6">
            <div className="flex items-center gap-3 border-b border-[var(--line)] pb-4">
              <span className="text-xs font-mono text-[var(--peri-2)] font-bold">03</span>
              <h3 className="text-lg font-medium text-white">Desired Functionalities & Integrations</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FEATURES_LIST.map((feat, i) => {
                const isSelected = selectedFeatures.includes(feat);
                return (
                  <div
                    key={i}
                    onClick={() => toggleFeature(feat)}
                    className={`p-3.5 rounded-xl border text-xs cursor-pointer transition-all flex items-start gap-3 ${
                      isSelected
                        ? 'bg-[var(--accent-mint)]/10 border-[var(--accent-mint)]/40 text-white'
                        : 'bg-white/5 border-white/10 text-[var(--ink-2)] hover:bg-white/10'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-[var(--accent-mint)] text-black' : 'border border-white/20'
                    }`}>
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                    <span>{feat}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* STEP 4: DESIGN STYLE & AESTHETIC */}
          <div className="p-6 sm:p-8 rounded-3xl glass-card border border-[var(--line)] space-y-6">
            <div className="flex items-center gap-3 border-b border-[var(--line)] pb-4">
              <span className="text-xs font-mono text-[var(--peri-2)] font-bold">04</span>
              <h3 className="text-lg font-medium text-white">Design Aesthetic Direction</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {DESIGN_STYLES.map((style) => (
                <div
                  key={style.id}
                  onClick={() => setDesignStyle(style.name)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    designStyle === style.name
                      ? 'bg-[var(--peri)]/20 border-[var(--peri)] text-white shadow-md'
                      : 'bg-white/5 border-white/10 text-[var(--ink-2)] hover:bg-white/10'
                  }`}
                >
                  <div className="font-medium text-sm text-white mb-1">{style.name}</div>
                  <div className="text-xs text-[var(--ink-3)]">{style.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* STEP 5: BUDGET, TIMELINE & NOTES */}
          <div className="p-6 sm:p-8 rounded-3xl glass-card border border-[var(--line)] space-y-6">
            <div className="flex items-center gap-3 border-b border-[var(--line)] pb-4">
              <span className="text-xs font-mono text-[var(--peri-2)] font-bold">05</span>
              <h3 className="text-lg font-medium text-white">Investment Scope & References</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-mono uppercase text-[var(--ink-3)] block mb-1.5">
                  Estimated Budget
                </label>
                <select
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#140c48] border border-white/15 text-sm text-white focus:border-[var(--peri)] focus:outline-none"
                >
                  {BUDGET_RANGES.map((b, i) => (
                    <option key={i} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-mono uppercase text-[var(--ink-3)] block mb-1.5">
                  Target Launch Timeline
                </label>
                <select
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#140c48] border border-white/15 text-sm text-white focus:border-[var(--peri)] focus:outline-none"
                >
                  {TIMELINES.map((t, i) => (
                    <option key={i} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-mono uppercase text-[var(--ink-3)] block mb-1.5">
                Reference Websites or Inspiration URLs
              </label>
              <input
                type="text"
                value={referenceLinks}
                onChange={(e) => setReferenceLinks(e.target.value)}
                placeholder="e.g. apple.com, stripe.com/press, linear.app"
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white focus:border-[var(--peri)] focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-mono uppercase text-[var(--ink-3)] block mb-1.5">
                Project Notes & Specific Requirements
              </label>
              <textarea
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell us about your brand positioning, target audience, technical constraints, or specific conversion goals..."
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white focus:border-[var(--peri)] focus:outline-none leading-relaxed"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full btn-primary !h-14 !text-base shadow-2xl justify-center disabled:opacity-50"
            >
              <Sparkles className="w-5 h-5 text-[var(--accent-mint)]" />
              <span>
                {isSubmitting ? 'Registering Project Brief...' : 'Submit Bespoke Project Brief'}
              </span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <p className="text-center text-xs font-mono text-[var(--ink-3)] mt-3">
              No immediate payment required · Our creative director reviews every submission within 24 hours.
            </p>
          </div>
        </form>
      )}
    </div>
  );
}

export default function CustomDesignPage() {
  return (
    <Suspense fallback={
      <div className="max-w-4xl mx-auto px-4 py-20 text-center text-sm font-mono text-[var(--ink-3)]">
        Loading Commission Wizard...
      </div>
    }>
      <CustomDesignContent />
    </Suspense>
  );
}
