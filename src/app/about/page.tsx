'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight, ShieldCheck, Heart, Terminal, Compass } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-20">
      {/* Manifesto Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="chip-base text-[var(--peri-2)]">
          THE NECTARLINE MANIFESTO
        </div>
        <h1 className="text-4xl sm:text-6xl font-light tracking-tight text-white leading-tight">
          Where engineering rigor meets{' '}
          <span className="serif-italic text-[var(--peri-2)]">sensorial art.</span>
        </h1>
        <p className="text-base text-[var(--ink-2)] font-light leading-relaxed">
          Nectarline was founded on a simple conviction: modern businesses should never have to choose between sterile cookie-cutter templates and six-figure agency development delays.
        </p>
      </div>

      {/* Philosophy Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-8 rounded-3xl glass-surface border border-[var(--line)] space-y-4">
          <span className="text-xs font-mono text-[var(--peri-2)]">PRINCIPLE 01</span>
          <h3 className="text-2xl font-light text-white">Supply-Side Craft</h3>
          <p className="text-xs sm:text-sm text-[var(--ink-2)] leading-relaxed">
            By curating ready-to-deploy blueprints directly on the supply side, we remove the bloated overhead of middleman dev shops. Everything is tested for sub-second latency, accessible typography, and SEO supremacy.
          </p>
        </div>

        <div className="p-8 rounded-3xl glass-surface border border-[var(--line)] space-y-4">
          <span className="text-xs font-mono text-[var(--accent-mint)]">PRINCIPLE 02</span>
          <h3 className="text-2xl font-light text-white">Predictable Economics</h3>
          <p className="text-xs sm:text-sm text-[var(--ink-2)] leading-relaxed">
            Our flexible rental model enables emerging restaurants, boutique hotels, and independent ventures to launch with zero upfront debt, upgrading or owning their codebase whenever they choose.
          </p>
        </div>

        <div className="p-8 rounded-3xl glass-surface border border-[var(--line)] space-y-4">
          <span className="text-xs font-mono text-[#ff8fd8]">PRINCIPLE 03</span>
          <h3 className="text-2xl font-light text-white">Sensorial Interaction</h3>
          <p className="text-xs sm:text-sm text-[var(--ink-2)] leading-relaxed">
            From subtle dusk lotus water ripples to responsive 3D koi deformations, we treat interactive motion not as decoration, but as an emotional bridge between brand and customer.
          </p>
        </div>
      </div>

      {/* Leadership & Studio Team */}
      <div className="space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="chip-base text-[var(--ink-3)]">STUDIO LEADERSHIP</span>
          <h2 className="text-3xl font-light text-white">
            Architects, technologists, and art directors.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { name: 'Elena Vance', role: 'Principal Art Director', bio: 'Former creative lead at Pentagram and Linear design alum. Oversees typographic art-direction and visual systems.', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop' },
            { name: 'Kenji Sato', role: 'Head of Core Architecture', bio: 'Specialist in Next.js 15, WebGL fluid shaders, and distributed edge cloud infrastructure.', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop' },
            { name: 'Julian Wright', role: 'Director of Curation & Supply', bio: 'Pioneered supply-side media packaging and programmatic deal structuring across Tokyo and London.', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop' },
          ].map((member, idx) => (
            <div key={idx} className="glass-card rounded-2xl p-6 border border-[var(--line)] space-y-4 text-center">
              <div className="w-24 h-24 rounded-full overflow-hidden mx-auto border-2 border-[var(--peri)]/40 shadow-xl">
                <img src={member.img} alt={member.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="text-lg font-medium text-white">{member.name}</h4>
                <div className="text-xs font-mono text-[var(--peri-2)]">{member.role}</div>
              </div>
              <p className="text-xs text-[var(--ink-2)] leading-relaxed">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Box */}
      <div className="p-8 sm:p-12 rounded-3xl glass-surface border border-[var(--line-strong)] text-center space-y-6 max-w-3xl mx-auto">
        <h3 className="text-3xl font-light text-white">
          Join the forward-thinking businesses launching on Nectarline.
        </h3>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/explore" className="btn-primary">
            Explore All Blueprints
          </Link>
          <Link href="/contact" className="btn-ghost">
            Get in Touch
          </Link>
        </div>
      </div>
    </div>
  );
}
