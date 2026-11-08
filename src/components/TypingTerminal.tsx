'use client';

import React, { useState, useEffect } from 'react';

const CODE_STRING = `{
  "id": "7f3a9c1e00b24d6e8a51c0ffee42d0e1",
  "at": 2,
  "tmax": 120,
  "imp": [{
    "id": "1",
    "pmp": {
      "private_auction": 1,
      "deals": [{
        "id": "nl.pond.0428",
        "bidfloor": 4.80,
        "at": 1,
        "ext": { "priority": 1 }
      }]
    }
  }]
}`;

export default function TypingTerminal() {
  const [displayedText, setDisplayedText] = useState('');
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    if (index < CODE_STRING.length) {
      const char = CODE_STRING[index];
      const delay = char === '\n' ? 120 : 24;

      timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + char);
        setIndex((prev) => prev + 1);
      }, delay);
    } else {
      // Loop after 3.2s
      timeout = setTimeout(() => {
        setDisplayedText('');
        setIndex(0);
      }, 3200);
    }

    return () => clearTimeout(timeout);
  }, [index]);

  return (
    <div className="w-full rounded-2xl glass-card border border-[var(--line-strong)] p-5 font-mono text-xs overflow-hidden">
      {/* Header Row */}
      <div className="flex items-center justify-between pb-3 border-b border-white/10 text-[var(--ink-3)]">
        <span className="text-white font-medium">bid_request.json</span>
        <span className="text-[11px] px-2 py-0.5 rounded bg-white/5 border border-white/10">
          OpenRTB 2.6
        </span>
      </div>

      {/* Code Area */}
      <div className="py-4 h-56 overflow-hidden text-[rgba(214,204,255,0.85)] leading-relaxed whitespace-pre font-mono text-[12px] sm:text-[13px]">
        {displayedText}
        <span className="inline-block w-2 h-4 ml-0.5 bg-[var(--peri-2)] animate-pulse align-middle" />
      </div>

      {/* Footer Row */}
      <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-[var(--ink-3)]">
        <span className="text-[var(--peri-2)]">deal nl.pond.0428</span>
        <div className="flex items-center gap-1.5">
          <span className="live-dot !w-1.5 !h-1.5" />
          <span className="text-[var(--accent-mint)]">ready</span>
        </div>
      </div>
    </div>
  );
}
