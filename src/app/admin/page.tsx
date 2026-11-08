'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { WebsiteCategory, WebsiteTemplate, ProjectStatus } from '@/lib/types';
import { 
  Shield, Plus, Search, Filter, Edit3, Check, 
  Trash2, ArrowUpRight, DollarSign, Users, Layers, 
  TrendingUp, Sparkles, CheckCircle2, ChevronRight, UserCheck 
} from 'lucide-react';

const ALL_PROJECT_STATUSES: ProjectStatus[] = [
  'Submitted',
  'Reviewing',
  'Quotation Sent',
  'Confirmed',
  'In Progress',
  'Review',
  'Completed'
];

export default function AdminDashboardPage() {
  const { 
    currentUser, 
    switchRole, 
    templates, 
    addTemplate, 
    updateTemplate, 
    customProjects, 
    updateProjectStatus, 
    customerWebsites, 
    orders, 
    showToast 
  } = useApp();

  const [activeAdminTab, setActiveAdminTab] = useState<'overview' | 'products' | 'projects' | 'orders' | 'customers'>('overview');
  
  // New Product Modal State
  const [showAddProductModal, setShowAddProductModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<WebsiteCategory>('Business');
  const [newTagline, setNewTagline] = useState('');
  const [newRentalPrice, setNewRentalPrice] = useState('79');
  const [newPurchasePrice, setNewPurchasePrice] = useState('690');
  const [newPreviewImage, setNewPreviewImage] = useState('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop');

  // Quotation edit modal state
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [quoteInput, setQuoteInput] = useState<string>('7500');

  // If not admin, show graceful role switcher
  if (currentUser.role !== 'admin') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-[var(--peri)]/20 border border-[var(--peri)]/40 flex items-center justify-center text-[var(--peri-2)] mx-auto">
          <Shield className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-light text-white">Administrator Access Protected</h2>
          <p className="text-sm text-[var(--ink-2)] max-w-md mx-auto">
            You are currently signed in as <strong>{currentUser.name} (Client Profile)</strong>. Switch to the Studio Director role to inspect and manage commercial studio operations.
          </p>
        </div>
        <button
          onClick={() => switchRole('admin')}
          className="btn-primary !px-8"
        >
          <UserCheck className="w-4 h-4" />
          <span>Switch to Admin Profile (Elena Vance)</span>
        </button>
      </div>
    );
  }

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newTpl: WebsiteTemplate = {
      id: `tpl-${Date.now()}`,
      slug: newTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name: newTitle,
      category: newCategory,
      tagline: newTagline || 'Modern responsive digital presence engineered with Next.js 15.',
      description: newTagline || 'Curated blueprint designed for rapid commercial deployment.',
      fullDescription: 'Production-ready architecture with clean component hierarchy, fast SSD cloud deployment, and automated HTTPS certificates.',
      priceVND: Number(newPurchasePrice) > 1000 ? Number(newPurchasePrice) : 800000,
      rentalPriceMonthly: Number(newRentalPrice) || 69,
      rentalPriceAnnual: Math.round((Number(newRentalPrice) || 69) * 0.8),
      purchasePrice: Number(newPurchasePrice) || 590,
      previewImage: newPreviewImage,
      galleryImages: [newPreviewImage],
      features: ['Responsive Layout', 'SEO Metadata Engine', 'SSL Encrypted', 'Modern Typography'],
      includedPages: ['Home', 'About', 'Services', 'Contact'],
      techStack: ['Next.js 15', 'TypeScript', 'Tailwind CSS'],
      integrations: ['Google Analytics', 'Stripe'],
      rating: 5.0,
      reviewsCount: 1,
      isFeatured: true,
      isPopular: false,
      deliveryRental: '24 Hours',
      deliveryPurchase: 'Immediate Download',
      accentColor: '#6f78ff',
      demoType: 'corporate'
    };

    addTemplate(newTpl);
    setShowAddProductModal(false);
    setNewTitle('');
    setNewTagline('');
  };

  const handleSendQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProjectId) return;
    const amount = Number(quoteInput) || 5000;
    updateProjectStatus(selectedProjectId, 'Quotation Sent', amount);
    setSelectedProjectId(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Admin Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl glass-surface border border-[rgba(80,220,160,0.3)] shadow-2xl">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[var(--accent-mint)] to-[#34d399] flex items-center justify-center text-black font-mono text-xl font-bold shadow-lg">
            EV
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-medium text-white">Elena Vance (Studio Director)</h1>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-[var(--accent-mint)]/20 text-[var(--accent-mint)] border border-[var(--accent-mint)]/40">
                SUPER ADMIN
              </span>
            </div>
            <p className="text-xs text-[var(--ink-3)] font-mono">
              Nectarline Operations & Commercial Engine · All Systems Active
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowAddProductModal(true)}
            className="btn-primary !h-10 !text-xs !bg-[var(--accent-mint)] hover:!bg-emerald-400 !text-black !shadow-emerald-500/30"
          >
            <Plus className="w-4 h-4" />
            <span>+ Add Template Blueprint</span>
          </button>

          <button
            onClick={() => switchRole('customer')}
            className="btn-ghost !h-10 !text-xs"
            title="Switch back to Customer mode"
          >
            <span>Exit to Customer View</span>
          </button>
        </div>
      </div>

      {/* Admin Module Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[var(--line)]">
        {[
          { key: 'overview', label: 'Studio Overview' },
          { key: 'products', label: `Templates Catalog (${templates.length})` },
          { key: 'projects', label: `Custom Projects (${customProjects.length})` },
          { key: 'orders', label: `Orders & Revenue (${orders.length})` },
          { key: 'customers', label: `Active Rentals (${customerWebsites.length})` },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveAdminTab(tab.key as any)}
            className={`px-4 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
              activeAdminTab === tab.key
                ? 'bg-[var(--accent-mint)] text-black font-semibold shadow-md'
                : 'text-[var(--ink-2)] hover:text-white hover:bg-white/5'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* MODULE 1: STUDIO OVERVIEW */}
      {activeAdminTab === 'overview' && (
        <div className="space-y-8">
          {/* Executive Metrics Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl glass-card border border-[var(--line)]">
              <span className="text-xs font-mono text-[var(--ink-3)]">Total Platform Revenue</span>
              <div className="text-3xl font-mono font-light text-white mt-1">$148,250</div>
              <div className="text-[11px] font-mono text-[var(--accent-mint)] mt-2">
                ▲ +22.4% vs last month
              </div>
            </div>

            <div className="p-5 rounded-2xl glass-card border border-[var(--line)]">
              <span className="text-xs font-mono text-[var(--ink-3)]">Monthly Recurring (MRR)</span>
              <div className="text-3xl font-mono font-light text-white mt-1">$24,800</div>
              <div className="text-[11px] font-mono text-[var(--peri-2)] mt-2">
                {customerWebsites.length} Active Website Subscriptions
              </div>
            </div>

            <div className="p-5 rounded-2xl glass-card border border-[var(--line)]">
              <span className="text-xs font-mono text-[var(--ink-3)]">Custom Projects in Flight</span>
              <div className="text-3xl font-mono font-light text-white mt-1">{customProjects.length}</div>
              <div className="text-[11px] font-mono text-[#ff8fd8] mt-2">
                {customProjects.filter(p => p.status === 'Submitted' || p.status === 'Reviewing').length} require quotation review
              </div>
            </div>

            <div className="p-5 rounded-2xl glass-card border border-[var(--line)]">
              <span className="text-xs font-mono text-[var(--ink-3)]">Curated Blueprints</span>
              <div className="text-3xl font-mono font-light text-white mt-1">{templates.length}</div>
              <div className="text-[11px] font-mono text-[var(--accent-mint)] mt-2">
                45+ total assets
              </div>
            </div>
          </div>

          {/* Quick Pipeline Status */}
          <div className="p-6 rounded-3xl glass-surface border border-[var(--line-strong)] space-y-4">
            <h3 className="text-lg font-light text-white">Recent Custom Design Submissions</h3>
            <div className="divide-y divide-[var(--line)]">
              {customProjects.slice(0, 3).map((proj) => (
                <div key={proj.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white text-sm">{proj.companyName}</span>
                      <span className="text-xs font-mono text-[var(--ink-3)]">({proj.clientName})</span>
                    </div>
                    <p className="text-xs text-[var(--ink-2)]">{proj.websiteType} · {proj.budgetRange}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="px-2.5 py-1 rounded text-xs font-mono bg-[var(--peri)]/20 text-[var(--peri-2)] border border-[var(--peri)]/30">
                      {proj.status}
                    </span>
                    <button
                      onClick={() => {
                        setActiveAdminTab('projects');
                      }}
                      className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs text-white"
                    >
                      Inspect Brief
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODULE 2: WEBSITE PRODUCTS CATALOG */}
      {activeAdminTab === 'products' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-light text-white">All Marketplace Templates ({templates.length})</h3>
            <button
              onClick={() => setShowAddProductModal(true)}
              className="btn-primary !h-9 !text-xs !bg-[var(--accent-mint)] hover:!bg-emerald-400 !text-black"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add New Template</span>
            </button>
          </div>

          <div className="rounded-3xl glass-surface border border-[var(--line)] overflow-hidden">
            <div className="grid grid-cols-6 p-4 bg-[#140c44]/80 text-[11px] font-mono uppercase tracking-wider text-[var(--ink-3)] border-b border-[var(--line)]">
              <span className="col-span-2">Template Name & Category</span>
              <span>Rental / mo</span>
              <span>Buyout Price</span>
              <span>Status</span>
              <span className="text-right">Actions</span>
            </div>

            <div className="divide-y divide-[var(--line)]">
              {templates.map((tpl) => (
                <div key={tpl.id} className="grid grid-cols-6 p-4 text-xs text-[var(--ink-2)] hover:bg-white/5 transition-colors items-center">
                  <div className="col-span-2 flex items-center gap-3">
                    <div className="w-12 h-8 rounded overflow-hidden bg-black/40 shrink-0">
                      <img src={tpl.previewImage} alt={tpl.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <div className="font-medium text-white">{tpl.name}</div>
                      <div className="text-[10px] font-mono text-[var(--ink-3)]">{tpl.category}</div>
                    </div>
                  </div>

                  <span className="font-mono text-white">${tpl.rentalPriceMonthly}/mo</span>
                  <span className="font-mono text-[var(--accent-mint)]">${tpl.purchasePrice}</span>
                  <div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-[var(--peri)]/20 text-[var(--peri-2)]">
                      {tpl.isFeatured ? 'Featured' : 'Live'}
                    </span>
                  </div>

                  <div className="text-right flex items-center justify-end gap-2">
                    <Link
                      href={`/website/${tpl.id}`}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white"
                      title="View Public Page"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      onClick={() => {
                        updateTemplate(tpl.id, { isFeatured: !tpl.isFeatured });
                      }}
                      className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-[11px] font-mono text-white"
                    >
                      {tpl.isFeatured ? 'Unpin' : 'Feature'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODULE 3: CUSTOM PROJECTS PIPELINE */}
      {activeAdminTab === 'projects' && (
        <div className="space-y-6">
          <h3 className="text-xl font-light text-white">Client Custom Engineering Pipeline</h3>
          <p className="text-xs text-[var(--ink-3)]">
            Move projects through stages, send price quotes, and manage client briefs.
          </p>

          <div className="space-y-4">
            {customProjects.map((proj) => (
              <div key={proj.id} className="p-6 rounded-3xl glass-surface border border-[var(--line-strong)] space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--line)] pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-base font-semibold text-white">{proj.companyName}</span>
                      <span className="font-mono text-xs text-[var(--peri-2)]">({proj.id})</span>
                    </div>
                    <div className="text-xs text-[var(--ink-3)] font-mono">
                      Client: {proj.clientName} ({proj.clientEmail}) · Industry: {proj.industry}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-[var(--ink-3)]">Status:</span>
                    <select
                      value={proj.status}
                      onChange={(e) => updateProjectStatus(proj.id, e.target.value as ProjectStatus)}
                      className="px-3 py-1.5 rounded-lg bg-[#140c48] border border-[var(--peri)] text-xs text-white focus:outline-none font-mono"
                    >
                      {ALL_PROJECT_STATUSES.map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono text-[var(--ink-2)]">
                  <div><strong>Scope:</strong> {proj.websiteType}</div>
                  <div><strong>Budget Est:</strong> {proj.budgetRange}</div>
                  <div><strong>Quotation:</strong> <span className="text-[var(--accent-mint)] font-bold">${proj.quotationAmount?.toLocaleString() || 'Unset'}</span></div>
                </div>

                {proj.notes && (
                  <p className="text-xs text-[var(--ink-3)] italic bg-black/20 p-3 rounded-xl border border-white/5">
                    "{proj.notes}"
                  </p>
                )}

                <div className="pt-2 flex items-center justify-between border-t border-[var(--line)]">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.features.slice(0, 3).map((f, i) => (
                      <span key={i} className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 text-[var(--ink-3)]">
                        {f}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => {
                      setSelectedProjectId(proj.id);
                      setQuoteInput(proj.quotationAmount?.toString() || '6500');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[var(--peri)]/20 hover:bg-[var(--peri)]/30 border border-[var(--peri)]/40 text-xs text-white"
                  >
                    Set / Send Quotation
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODULE 4: ORDERS */}
      {activeAdminTab === 'orders' && (
        <div className="space-y-6">
          <h3 className="text-xl font-light text-white">Commercial Transactions & Invoices ({orders.length})</h3>

          <div className="rounded-3xl glass-surface border border-[var(--line)] overflow-hidden">
            <div className="grid grid-cols-5 p-4 bg-[#140c44]/80 text-[11px] font-mono uppercase tracking-wider text-[var(--ink-3)] border-b border-[var(--line)]">
              <span className="col-span-2">Customer / Order</span>
              <span>Invoice #</span>
              <span>Amount</span>
              <span>Status</span>
            </div>

            <div className="divide-y divide-[var(--line)]">
              {orders.map((ord) => (
                <div key={ord.id} className="grid grid-cols-5 p-4 text-xs text-[var(--ink-2)] hover:bg-white/5 transition-colors items-center">
                  <div className="col-span-2">
                    <div className="font-medium text-white">{ord.customerName} ({ord.customerEmail})</div>
                    <div className="text-[10px] font-mono text-[var(--ink-3)]">{ord.itemName}</div>
                  </div>
                  <span className="font-mono text-xs">{ord.invoiceNumber}</span>
                  <span className="font-mono text-xs font-semibold text-white">${ord.amount}</span>
                  <div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-[var(--accent-mint)]/20 text-[var(--accent-mint)]">
                      {ord.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODULE 5: CUSTOMERS / RENTALS */}
      {activeAdminTab === 'customers' && (
        <div className="space-y-6">
          <h3 className="text-xl font-light text-white">Active Deployed Website Subscriptions ({customerWebsites.length})</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {customerWebsites.map((site) => (
              <div key={site.id} className="p-5 rounded-2xl glass-card border border-[var(--line)] space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-white">{site.name}</h4>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-[var(--accent-mint)]/20 text-[var(--accent-mint)]">
                    {site.status}
                  </span>
                </div>
                <div className="text-xs font-mono text-[var(--peri-2)]">{site.domain}</div>
                <div className="text-xs text-[var(--ink-3)] font-mono">
                  Monthly fee: ${site.monthlyCost || 79} · Renewal: {site.renewalDate || '2026-12-01'}
                </div>
                <div className="pt-2 border-t border-white/5 flex justify-end">
                  <a
                    href={site.deploymentUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-mono text-white hover:text-[var(--accent-mint)] flex items-center gap-1"
                  >
                    <span>Inspect Live Container</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODAL: ADD NEW TEMPLATE */}
      {showAddProductModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-lg rounded-2xl glass-surface border border-[var(--line-strong)] p-6 space-y-4">
            <h3 className="text-lg font-light text-white">Add New Website Blueprint</h3>
            <form onSubmit={handleCreateProduct} className="space-y-3">
              <div>
                <label className="text-xs font-mono text-[var(--ink-3)] block mb-1">Blueprint Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Aether DeepTech Portal"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/15 text-xs text-white"
                />
              </div>

              <div>
                <label className="text-xs font-mono text-[var(--ink-3)] block mb-1">Category</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as WebsiteCategory)}
                  className="w-full px-3 py-2 rounded-lg bg-[#140c48] border border-white/15 text-xs text-white"
                >
                  {['Business', 'Restaurant', 'E-commerce', 'Beauty', 'Hotel', 'Portfolio', 'Education', 'Real Estate', 'Landing Page'].map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-mono text-[var(--ink-3)] block mb-1">Monthly Rental ($)</label>
                  <input
                    type="number"
                    value={newRentalPrice}
                    onChange={(e) => setNewRentalPrice(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/15 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="text-xs font-mono text-[var(--ink-3)] block mb-1">Purchase Price ($)</label>
                  <input
                    type="number"
                    value={newPurchasePrice}
                    onChange={(e) => setNewPurchasePrice(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/15 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-mono text-[var(--ink-3)] block mb-1">Preview Image URL</label>
                <input
                  type="text"
                  value={newPreviewImage}
                  onChange={(e) => setNewPreviewImage(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/15 text-xs text-white"
                />
              </div>

              <div className="flex items-center gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddProductModal(false)}
                  className="flex-1 py-2 rounded-lg bg-white/10 text-xs text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-lg bg-[var(--accent-mint)] text-black font-semibold text-xs"
                >
                  Create & Publish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: SET QUOTATION AMOUNT */}
      {selectedProjectId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md rounded-2xl glass-surface border border-[var(--line-strong)] p-6 space-y-4">
            <h3 className="text-lg font-light text-white">Send Project Quotation</h3>
            <p className="text-xs text-[var(--ink-2)]">
              Set the binding quotation for <strong>Project #{selectedProjectId}</strong>. This will move status to "Quotation Sent" and allow the client to approve it.
            </p>
            <form onSubmit={handleSendQuote} className="space-y-4">
              <div>
                <label className="text-xs font-mono text-[var(--ink-3)] block mb-1">Quotation Amount ($)</label>
                <input
                  type="number"
                  value={quoteInput}
                  onChange={(e) => setQuoteInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/15 text-sm font-mono text-white"
                />
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProjectId(null)}
                  className="flex-1 py-2 rounded-lg bg-white/10 text-xs text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-lg bg-[var(--peri)] text-white font-semibold text-xs shadow-lg"
                >
                  Send Quotation to Client
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
