'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { Shield, User, ArrowRight, Lock, Mail, Sparkles, CheckCircle2 } from 'lucide-react';

export default function AuthPage() {
  const router = useRouter();
  const { currentUser, switchRole, showToast } = useApp();

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast(`Signed in successfully as ${email || currentUser.name}`);
    router.push('/dashboard');
  };

  const handleQuickDemo = (role: 'customer' | 'admin') => {
    switchRole(role);
    if (role === 'admin') {
      router.push('/admin');
    } else {
      router.push('/dashboard');
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 space-y-8">
      <div className="text-center space-y-3">
        <Link href="/" className="inline-flex items-center gap-3">
          <span className="logo-orb !w-8 !h-8" />
          <span className="text-2xl font-semibold tracking-tight text-white">Nectarline</span>
        </Link>
        <h1 className="text-2xl font-light text-white">
          {mode === 'login' ? 'Access Studio Workspace' : 'Create Client Workspace'}
        </h1>
        <p className="text-xs text-[var(--ink-2)]">
          Manage your rented templates, bespoke project requests, and invoices.
        </p>
      </div>

      {/* Quick Demo Sign In Box */}
      <div className="p-5 rounded-2xl glass-surface border border-[var(--line-strong)] space-y-3 text-center">
        <span className="text-[11px] font-mono text-[var(--peri-2)] uppercase tracking-wider block">
          One-Click Instant Demo Profiles
        </span>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => handleQuickDemo('customer')}
            className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-left transition-colors flex items-center gap-2.5"
          >
            <User className="w-4 h-4 text-[var(--peri-2)] shrink-0" />
            <div>
              <div className="text-xs font-semibold text-white">Alex Rivera</div>
              <div className="text-[10px] text-[var(--ink-3)] font-mono">Client Account</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleQuickDemo('admin')}
            className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-left transition-colors flex items-center gap-2.5"
          >
            <Shield className="w-4 h-4 text-[var(--accent-mint)] shrink-0" />
            <div>
              <div className="text-xs font-semibold text-white">Elena Vance</div>
              <div className="text-[10px] text-[var(--ink-3)] font-mono">Admin Director</div>
            </div>
          </button>
        </div>
      </div>

      {/* Main Form */}
      <div className="p-8 rounded-3xl glass-card border border-[var(--line)] shadow-2xl space-y-6">
        <div className="flex border-b border-[var(--line)] pb-3">
          <button
            onClick={() => setMode('login')}
            className={`flex-1 pb-2 text-xs font-semibold transition-colors border-b-2 -mb-3.5 ${
              mode === 'login'
                ? 'border-[var(--peri)] text-white'
                : 'border-transparent text-[var(--ink-3)] hover:text-white'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setMode('register')}
            className={`flex-1 pb-2 text-xs font-semibold transition-colors border-b-2 -mb-3.5 ${
              mode === 'register'
                ? 'border-[var(--peri)] text-white'
                : 'border-transparent text-[var(--ink-3)] hover:text-white'
            }`}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-mono uppercase text-[var(--ink-3)] block mb-1.5">
              Work Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[var(--ink-3)] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white focus:border-[var(--peri)] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-mono uppercase text-[var(--ink-3)] block mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[var(--ink-3)] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white focus:border-[var(--peri)] focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full btn-primary justify-center !h-12 !text-xs"
          >
            <span>{mode === 'login' ? 'Sign In to Workspace' : 'Create Free Account'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
