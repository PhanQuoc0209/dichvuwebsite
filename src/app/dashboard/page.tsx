'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { 
  Globe, Server, Shield, Layers, FileText, 
  CreditCard, Clock, CheckCircle2, AlertCircle, 
  ArrowUpRight, ArrowRight, ExternalLink, RefreshCw, Settings, 
  Sparkles, Check, ChevronRight, User, ShoppingBag 
} from 'lucide-react';

type TabKey = 'overview' | 'websites' | 'projects' | 'orders' | 'subscriptions' | 'support';

const PROJECT_STEPS = [
  'Submitted',
  'Reviewing',
  'Quotation Sent',
  'Confirmed',
  'In Progress',
  'Review',
  'Completed'
];

export default function CustomerDashboardPage() {
  const { 
    currentUser, 
    customerWebsites, 
    customProjects, 
    orders, 
    updateProjectStatus, 
    showToast,
    switchRole 
  } = useApp();

  const [activeTab, setActiveTab] = useState<TabKey>('overview');

  // Filter projects by current client or show all demo projects for this user
  const myProjects = customProjects;
  const myWebsites = customerWebsites;
  const myOrders = orders;

  const handleApproveQuote = (projectId: string) => {
    updateProjectStatus(projectId, 'Confirmed');
    showToast(`Quotation approved for Project #${projectId}! Project is now Confirmed and enters development.`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner with Client Info & Quick Role Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl glass-surface border border-[var(--line-strong)] shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[var(--peri)] to-[#c070ff] flex items-center justify-center text-white font-mono text-xl font-bold shadow-lg">
            {currentUser.avatarInitials || 'AR'}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-medium text-white">{currentUser.name}</h1>
              <span className="chip-base text-[var(--accent-mint)]">
                Active Client
              </span>
            </div>
            <p className="text-xs text-[var(--ink-3)] font-mono">
              {currentUser.company} · {currentUser.email}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/explore"
            className="btn-primary !h-10 !text-xs"
          >
            <span>+ Rent / Buy Blueprint</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={() => switchRole('admin')}
            className="btn-ghost !h-10 !text-xs !border-[var(--accent-mint)]/40 text-[var(--accent-mint)]"
            title="Switch into Director Admin View to test Admin operations"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Switch to Admin Mode</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[var(--line)]">
        {[
          { key: 'overview', label: 'Overview', icon: Layers },
          { key: 'websites', label: `My Websites (${myWebsites.length})`, icon: Globe },
          { key: 'projects', label: `Custom Projects (${myProjects.length})`, icon: Sparkles },
          { key: 'orders', label: `Orders & Receipts (${myOrders.length})`, icon: ShoppingBag },
          { key: 'subscriptions', label: 'Subscriptions & Hosting', icon: Server },
          { key: 'support', label: 'Support & Concierge', icon: Shield },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as TabKey)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-[var(--peri)] text-white shadow-md shadow-[var(--peri)]/30 font-semibold'
                  : 'text-[var(--ink-2)] hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB CONTENT: 1. OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl glass-card border border-[var(--line)]">
              <span className="text-xs font-mono text-[var(--ink-3)]">Active Websites</span>
              <div className="text-3xl font-mono font-light text-white mt-1">
                {myWebsites.filter(w => w.status === 'active').length}
              </div>
              <div className="text-[11px] font-mono text-[var(--accent-mint)] mt-2 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> All systems healthy
              </div>
            </div>

            <div className="p-5 rounded-2xl glass-card border border-[var(--line)]">
              <span className="text-xs font-mono text-[var(--ink-3)]">Active Rentals</span>
              <div className="text-3xl font-mono font-light text-white mt-1">
                {myWebsites.filter(w => w.type === 'rental').length}
              </div>
              <div className="text-[11px] font-mono text-[var(--peri-2)] mt-2">
                Managed by Nectarline Edge
              </div>
            </div>

            <div className="p-5 rounded-2xl glass-card border border-[var(--line)]">
              <span className="text-xs font-mono text-[var(--ink-3)]">Active Custom Projects</span>
              <div className="text-3xl font-mono font-light text-white mt-1">
                {myProjects.length}
              </div>
              <div className="text-[11px] font-mono text-[#ff8fd8] mt-2">
                Milestones in flight
              </div>
            </div>

            <div className="p-5 rounded-2xl glass-card border border-[var(--line)]">
              <span className="text-xs font-mono text-[var(--ink-3)]">Total Invoiced</span>
              <div className="text-3xl font-mono font-light text-white mt-1">
                ${myOrders.reduce((acc, o) => acc + o.amount, 0)}
              </div>
              <div className="text-[11px] font-mono text-[var(--ink-3)] mt-2">
                Across {myOrders.length} transactions
              </div>
            </div>
          </div>

          {/* Active Websites Snapshot */}
          <div className="p-6 rounded-3xl glass-surface border border-[var(--line-strong)] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-light text-white">Deployed Digital Properties</h3>
              <button
                onClick={() => setActiveTab('websites')}
                className="text-xs font-mono text-[var(--peri-2)] hover:underline"
              >
                View all ({myWebsites.length})
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {myWebsites.map((site) => (
                <div key={site.id} className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4">
                  <div className="w-16 h-12 rounded-lg overflow-hidden shrink-0 bg-black/40">
                    <img src={site.thumbnail} alt={site.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-medium text-white truncate">{site.name}</h4>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-[var(--accent-mint)]/20 text-[var(--accent-mint)]">
                        {site.status}
                      </span>
                    </div>
                    <a
                      href={site.deploymentUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-mono text-[var(--peri-2)] hover:underline flex items-center gap-1 mt-0.5 truncate"
                    >
                      <span>{site.domain}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Projects Progress Banner */}
          {myProjects.length > 0 && (
            <div className="p-6 rounded-3xl glass-card border border-[var(--line)] space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-light text-white">Active Custom Project Pipeline</h3>
                <button
                  onClick={() => setActiveTab('projects')}
                  className="text-xs font-mono text-[var(--peri-2)] hover:underline"
                >
                  Manage milestones
                </button>
              </div>

              {myProjects.slice(0, 1).map((proj) => {
                const stepIndex = PROJECT_STEPS.indexOf(proj.status);
                return (
                  <div key={proj.id} className="p-5 rounded-2xl bg-[#140c48]/60 border border-white/10 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-white">{proj.companyName}</span>
                          <span className="text-xs font-mono text-[var(--ink-3)]">({proj.id})</span>
                        </div>
                        <p className="text-xs text-[var(--ink-2)]">{proj.websiteType}</p>
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-mono bg-[var(--peri)]/20 text-[var(--peri-2)] border border-[var(--peri)]/40 self-start sm:self-auto">
                        Status: {proj.status}
                      </span>
                    </div>

                    {/* Step bar */}
                    <div className="grid grid-cols-7 gap-1 pt-2">
                      {PROJECT_STEPS.map((s, idx) => (
                        <div key={idx} className="space-y-1">
                          <div className={`h-1.5 rounded-full ${
                            idx <= stepIndex ? 'bg-[var(--peri-2)]' : 'bg-white/10'
                          }`} />
                          <span className={`text-[9px] font-mono block truncate ${
                            idx === stepIndex ? 'text-white font-bold' : 'text-[var(--ink-3)]'
                          }`}>
                            {s}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB CONTENT: 2. MY WEBSITES */}
      {activeTab === 'websites' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-light text-white">All Deployed Websites ({myWebsites.length})</h3>
            <Link href="/explore" className="btn-primary !h-9 !text-xs">
              + Deploy New Website
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myWebsites.map((site) => (
              <div key={site.id} className="p-6 rounded-3xl glass-surface border border-[var(--line)] flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-black/40 border border-white/10">
                    <img src={site.thumbnail} alt={site.name} className="w-full h-full object-cover" />
                    <div className="absolute top-3 left-3 px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-black/70 text-white backdrop-blur-md">
                      {site.type === 'rental' ? 'Managed Rental' : 'Perpetual License'}
                    </div>
                    <div className="absolute top-3 right-3 px-2 py-0.5 rounded text-[10px] font-mono bg-[var(--accent-mint)]/20 text-[var(--accent-mint)] border border-[var(--accent-mint)]/30 backdrop-blur-md">
                      {site.status.toUpperCase()}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-base font-medium text-white">{site.name}</h4>
                    <a
                      href={site.deploymentUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-mono text-[var(--peri-2)] hover:underline flex items-center gap-1 mt-1 truncate"
                    >
                      <Globe className="w-3.5 h-3.5" />
                      <span>{site.domain}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  <div className="space-y-1 text-xs font-mono text-[var(--ink-3)] pt-2 border-t border-white/5">
                    <div>SSL Certificate: <span className="text-[var(--accent-mint)]">Active (Let's Encrypt)</span></div>
                    {site.renewalDate && (
                      <div>Next Renewal: <span className="text-white">{site.renewalDate} (${site.monthlyCost}/mo)</span></div>
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--line)] flex items-center justify-between gap-2">
                  <a
                    href={site.deploymentUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-center text-xs font-medium text-white transition-colors"
                  >
                    Open Live Site
                  </a>
                  <button
                    onClick={() => showToast(`DNS & Custom Domain settings for ${site.domain} opened.`)}
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-[var(--ink-2)] hover:text-white transition-colors"
                    title="Domain & DNS Settings"
                  >
                    <Settings className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT: 3. CUSTOM PROJECTS */}
      {activeTab === 'projects' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-light text-white">Custom Engineering Requests ({myProjects.length})</h3>
              <p className="text-xs text-[var(--ink-3)]">Track design stages, review quotations, and approve milestones.</p>
            </div>
            <Link href="/custom-design" className="btn-primary !h-9 !text-xs">
              + Submit New Brief
            </Link>
          </div>

          <div className="space-y-6">
            {myProjects.map((proj) => {
              const stepIndex = PROJECT_STEPS.indexOf(proj.status);
              return (
                <div key={proj.id} className="p-6 sm:p-8 rounded-3xl glass-surface border border-[var(--line-strong)] space-y-6">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--line)] pb-4">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="text-lg font-semibold text-white">{proj.companyName}</span>
                        <span className="font-mono text-xs text-[var(--peri-2)] px-2 py-0.5 rounded bg-[var(--peri)]/10 border border-[var(--peri)]/20">
                          {proj.id}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--ink-2)] mt-1">{proj.websiteType} · {proj.industry}</p>
                    </div>

                    <div className="text-right">
                      <span className="text-xs font-mono text-[var(--ink-3)] block">Target Investment</span>
                      <span className="text-sm font-mono font-medium text-white">{proj.budgetRange}</span>
                    </div>
                  </div>

                  {/* 7-Step Visual Timeline */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono text-[var(--ink-3)]">
                      <span>Milestone Pipeline</span>
                      <span className="text-[var(--peri-2)] font-semibold">{proj.status}</span>
                    </div>
                    <div className="grid grid-cols-7 gap-1.5">
                      {PROJECT_STEPS.map((s, idx) => {
                        const isDone = idx < stepIndex;
                        const isCurrent = idx === stepIndex;
                        return (
                          <div key={idx} className="space-y-1">
                            <div className={`h-2 rounded-full transition-all ${
                              isCurrent
                                ? 'bg-[var(--accent-mint)] shadow-md shadow-[var(--accent-mint)]/40'
                                : isDone
                                ? 'bg-[var(--peri-2)]'
                                : 'bg-white/10'
                            }`} />
                            <span className={`text-[10px] font-mono block truncate ${
                              isCurrent ? 'text-[var(--accent-mint)] font-bold' : isDone ? 'text-white' : 'text-[var(--ink-3)]'
                            }`}>
                              {s}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Quotation Action Banner if quotation_sent */}
                  {proj.status === 'Quotation Sent' && (
                    <div className="p-5 rounded-2xl bg-gradient-to-r from-purple-950/40 to-indigo-950/40 border border-[var(--peri)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <span className="text-[11px] font-mono uppercase text-[var(--peri-2)] block">
                          Quotation Prepared by Studio Lead
                        </span>
                        <div className="text-2xl font-mono font-semibold text-white">
                          ${proj.quotationAmount?.toLocaleString() || '6,400'}
                        </div>
                        <p className="text-xs text-[var(--ink-2)] mt-1">
                          Includes full design system, Next.js 15 repository, and 4 weeks delivery.
                        </p>
                      </div>

                      <button
                        onClick={() => handleApproveQuote(proj.id)}
                        className="btn-primary !h-10 !text-xs shrink-0"
                      >
                        <Check className="w-4 h-4" />
                        <span>Accept Quotation & Confirm Milestone</span>
                      </button>
                    </div>
                  )}

                  {/* Specs & Features breakdown */}
                  <div className="space-y-2">
                    <span className="text-xs font-mono text-[var(--ink-3)]">Selected Scope Features:</span>
                    <div className="flex flex-wrap gap-2">
                      {proj.features.map((f, i) => (
                        <span key={i} className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/5 border border-white/10 text-[var(--ink-2)]">
                          ✓ {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB CONTENT: 4. ORDERS & RECEIPTS */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          <h3 className="text-xl font-light text-white">Transaction & Billing History ({myOrders.length})</h3>

          <div className="rounded-3xl glass-surface border border-[var(--line)] overflow-hidden">
            <div className="grid grid-cols-5 p-4 bg-[#140c44]/80 text-[11px] font-mono uppercase tracking-wider text-[var(--ink-3)] border-b border-[var(--line)]">
              <span className="col-span-2">Item / Service</span>
              <span>Invoice #</span>
              <span>Amount</span>
              <span>Status</span>
            </div>

            <div className="divide-y divide-[var(--line)]">
              {myOrders.map((ord) => (
                <div key={ord.id} className="grid grid-cols-5 p-4 text-xs text-[var(--ink-2)] hover:bg-white/5 transition-colors items-center">
                  <div className="col-span-2">
                    <div className="font-medium text-white">{ord.itemName}</div>
                    <div className="text-[10px] font-mono text-[var(--ink-3)]">{ord.date}</div>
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

      {/* TAB CONTENT: 5. SUBSCRIPTIONS & HOSTING */}
      {activeTab === 'subscriptions' && (
        <div className="p-8 rounded-3xl glass-surface border border-[var(--line-strong)] space-y-6">
          <h3 className="text-xl font-light text-white">Active Website Subscriptions</h3>
          <p className="text-xs sm:text-sm text-[var(--ink-2)] leading-relaxed">
            Manage your monthly website rental agreements, domain DNS routing, and automated payment methods.
          </p>

          <div className="space-y-4">
            {myWebsites.filter(w => w.type === 'rental').map((site) => (
              <div key={site.id} className="p-5 rounded-2xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="text-base font-medium text-white">{site.name}</h4>
                  <div className="text-xs font-mono text-[var(--peri-2)] mt-0.5">{site.domain}</div>
                  <div className="text-[11px] font-mono text-[var(--ink-3)] mt-2">
                    Plan: {site.planName} · Renews on {site.renewalDate} (${site.monthlyCost}/month)
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => showToast(`Payment method updated for ${site.domain}`)}
                    className="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs text-white"
                  >
                    Update Card
                  </button>
                  <button
                    onClick={() => showToast(`Subscription for ${site.name} is active.`)}
                    className="px-3.5 py-1.5 rounded-xl bg-[var(--peri)] hover:bg-[var(--peri-2)] text-xs font-semibold text-white"
                  >
                    Manage Plan
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT: 6. SUPPORT */}
      {activeTab === 'support' && (
        <div className="p-8 rounded-3xl glass-surface border border-[var(--line-strong)] space-y-6">
          <h3 className="text-xl font-light text-white">Client Concierge & Direct Slack</h3>
          <p className="text-xs sm:text-sm text-[var(--ink-2)] leading-relaxed">
            As an active Nectarline client, you receive priority technical assistance, domain configuration support, and monthly content adjustment requests.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <span className="text-xs font-mono text-[var(--accent-mint)]">Ticket SLA: 4 Hours</span>
              <h4 className="text-sm font-medium text-white">Request Content / Design Change</h4>
              <p className="text-xs text-[var(--ink-3)]">
                Submit text modifications, image swaps, or new menu additions.
              </p>
              <button
                onClick={() => showToast('Change ticket opened! Our webmaster has received your request.')}
                className="mt-2 text-xs font-mono text-[var(--peri-2)] hover:underline"
              >
                + Open Change Ticket
              </button>
            </div>

            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <span className="text-xs font-mono text-[var(--peri-2)]">Direct Channel</span>
              <h4 className="text-sm font-medium text-white">Join Private Slack Desk</h4>
              <p className="text-xs text-[var(--ink-3)]">
                Chat in real-time with your assigned lead designer and engineer.
              </p>
              <a
                href="https://slack.com"
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-block text-xs font-mono text-[var(--accent-mint)] hover:underline"
              >
                Launch Slack Desk →
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
