'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Mail, MapPin, Phone, Send, CheckCircle2, ChevronDown } from 'lucide-react';

export default function ContactPage() {
  const { showToast } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Studio Inquiry');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    showToast('Your message has been dispatched to our studio partners!');
    setTimeout(() => {
      setName('');
      setEmail('');
      setMessage('');
      setSent(false);
    }, 4000);
  };

  const faqs = [
    {
      q: 'How quickly is a rented website deployed?',
      a: 'Standard rental containers are provisioned automatically within 24 to 48 hours. If you already have your own domain, simply point the DNS records to our edge servers and your site goes live instantly.'
    },
    {
      q: 'Can I purchase the full source code after renting for several months?',
      a: 'Yes! We offer a full buyout transition. Up to 30% of your accumulated rental payments can be credited directly towards acquiring perpetual source code ownership.'
    },
    {
      q: 'What does "Supply Side Studio" mean?',
      a: 'In traditional web agencies, clients pay heavy buy-side markups for project management, meetings, and subcontracted dev work. On the supply side, we pre-engineer, test, and maintain the underlying component architectures, giving you agency-tier quality at a fraction of the cost.'
    },
    {
      q: 'What if I need custom features added later?',
      a: 'Every Nectarline client can request custom engineering sprints or upgrade to higher monthly maintenance blocks anytime through the Customer Dashboard.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-20">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <div className="chip-base text-[var(--peri-2)]">
          STUDIO COMMUNICATIONS
        </div>
        <h1 className="text-4xl sm:text-6xl font-light tracking-tight text-white leading-tight">
          Let's build your <br />
          <span className="serif-italic text-[var(--peri-2)]">next digital presence.</span>
        </h1>
        <p className="text-sm sm:text-base text-[var(--ink-2)] font-light leading-relaxed">
          Have questions about our rental model, custom engineering scopes, or private deal partnerships? Reach our studio desk directly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Contact Form (7 cols) */}
        <div className="lg:col-span-7 p-6 sm:p-10 rounded-3xl glass-surface border border-[var(--line-strong)] shadow-2xl space-y-6">
          <h3 className="text-2xl font-light text-white">Send Direct Inquiry</h3>

          {sent ? (
            <div className="p-8 rounded-2xl bg-[var(--accent-mint)]/10 border border-[var(--accent-mint)]/30 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[var(--accent-mint)] mx-auto animate-pulse" />
              <h4 className="text-lg font-medium text-white">Message Dispatched!</h4>
              <p className="text-xs text-[var(--ink-2)]">
                Our studio director will respond to your email within 4 business hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-mono uppercase text-[var(--ink-3)] block mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Maya Thorne"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white focus:border-[var(--peri)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-mono uppercase text-[var(--ink-3)] block mb-1.5">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. maya@velvet.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white focus:border-[var(--peri)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-mono uppercase text-[var(--ink-3)] block mb-1.5">
                  Subject / Topic
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#140c48] border border-white/15 text-sm text-white focus:border-[var(--peri)] focus:outline-none"
                >
                  <option>General Studio Inquiry</option>
                  <option>Website Rental Clarification</option>
                  <option>Custom Bespoke Project Consultation</option>
                  <option>Enterprise Curation & Programmatic Deal ID</option>
                  <option>Press & Media Relations</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-mono uppercase text-[var(--ink-3)] block mb-1.5">
                  Your Message
                </label>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your brand timeline, budget parameters, or design questions..."
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white focus:border-[var(--peri)] focus:outline-none leading-relaxed"
                />
              </div>

              <button
                type="submit"
                className="w-full btn-primary justify-center !h-12 !text-sm"
              >
                <Send className="w-4 h-4" />
                <span>Transmit Message</span>
              </button>
            </form>
          )}
        </div>

        {/* Right: Studio Offices & Details (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-3xl glass-card border border-[var(--line)] space-y-4">
            <h4 className="text-sm font-mono uppercase tracking-wider text-[var(--peri-2)]">
              Global Studio Hubs
            </h4>

            <div className="space-y-4 text-xs text-[var(--ink-2)]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[var(--accent-mint)] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white">Tokyo Atelier</div>
                  <div>Shibuya Stream Tower, 21-1 Shibuya, Tokyo 150-0002</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[var(--accent-mint)] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white">San Francisco Desk</div>
                  <div>555 Montgomery St, Financial District, SF, CA 94111</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[var(--accent-mint)] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white">London Hub</div>
                  <div>Broadgate Tower, 20 Primrose St, London EC2A 2EW</div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--line)] space-y-2 text-xs font-mono text-[var(--ink-3)]">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[var(--peri-2)]" />
                <span>concierge@nectarline.studio</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[var(--peri-2)]" />
                <span>+1 (415) 890-4828</span>
              </div>
            </div>
          </div>

          {/* Quick FAQ preview */}
          <div className="p-6 rounded-3xl glass-card border border-[var(--line)] space-y-3">
            <h4 className="text-sm font-mono uppercase tracking-wider text-[var(--ink-3)]">
              Common Questions
            </h4>
            <div className="space-y-2">
              {faqs.map((faq, i) => (
                <div key={i} className="border-b border-white/5 pb-2">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full text-left text-xs font-medium text-white flex items-center justify-between py-1"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-3.5 h-3.5 text-[var(--ink-3)] transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                  </button>
                  {openFaq === i && (
                    <p className="text-[11px] text-[var(--ink-2)] mt-1 leading-relaxed">
                      {faq.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
