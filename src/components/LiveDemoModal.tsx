'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { 
  X, Laptop, Tablet, Smartphone, Undo2, ArrowRight, Lock
} from 'lucide-react';

export default function LiveDemoModal() {
  const { activePreviewTemplate, closeLiveDemo, openConsultation } = useApp();
  const [deviceViewport, setDeviceViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  if (!activePreviewTemplate) return null;

  const tpl = activePreviewTemplate;

  const handleSelectTemplate = () => {
    const selected = tpl;
    closeLiveDemo();
    openConsultation(selected);
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#0b0622]/95 backdrop-blur-xl animate-in fade-in duration-200">
      {/* 1. TOP BAR MATCHING SEC_30.JPG */}
      <div className="h-16 px-4 sm:px-6 bg-[#121214] border-b border-white/10 flex items-center justify-between gap-4 z-10">
        
        {/* Left: Quay Lại button */}
        <button
          onClick={closeLiveDemo}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs sm:text-sm font-semibold transition-colors group"
        >
          <Undo2 className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          <span>Quay Lại</span>
        </button>

        {/* Center: Device Viewport Tabs */}
        <div className="flex items-center gap-1 bg-black/50 p-1 rounded-xl border border-white/10">
          <button
            onClick={() => setDeviceViewport('desktop')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              deviceViewport === 'desktop'
                ? 'bg-lime-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Laptop className="w-3.5 h-3.5" />
            <span>Desktop</span>
          </button>
          
          <button
            onClick={() => setDeviceViewport('mobile')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              deviceViewport === 'mobile'
                ? 'bg-lime-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Mobile</span>
          </button>

          <button
            onClick={() => setDeviceViewport('tablet')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              deviceViewport === 'tablet'
                ? 'bg-lime-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Tablet className="w-3.5 h-3.5" />
            <span>Tablet</span>
          </button>
        </div>

        {/* Right: Chọn Mẫu Này & Close */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleSelectTemplate}
            className="flex items-center rounded-lg bg-[#84cc16] hover:bg-[#94e016] text-slate-950 font-bold text-xs sm:text-sm shadow-md transition-all group overflow-hidden active:scale-95"
          >
            <span className="px-3 sm:px-4 py-1.5 sm:py-2">Chọn Mẫu Này</span>
            <span className="bg-slate-950 text-white px-2.5 py-1.5 sm:py-2 flex items-center justify-center">
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </button>

          <button
            onClick={closeLiveDemo}
            className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 2. DEVICE PREVIEW CANVAS */}
      <div className="flex-1 overflow-auto p-2 sm:p-6 flex items-center justify-center bg-[#090518]">
        <div
          className={`transition-all duration-300 h-full flex flex-col rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-white ${
            deviceViewport === 'mobile'
              ? 'w-[390px] max-h-[820px]'
              : deviceViewport === 'tablet'
              ? 'w-[768px] max-h-[920px]'
              : 'w-full max-w-7xl max-h-[95vh]'
          }`}
        >
          {/* Browser frame address bar */}
          <div className="bg-[#1c1c1f] px-3.5 py-2 flex items-center justify-between border-b border-white/10 shrink-0">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/50 text-[11px] font-mono text-slate-300 border border-white/10">
              <Lock className="w-2.5 h-2.5 text-emerald-400" />
              <span>{tpl.domainPreview || `${tpl.slug}.mrweb.vn`}</span>
            </div>
            <div className="w-10" />
          </div>

          {/* Iframe or Interactive View */}
          <div className="flex-1 w-full h-full bg-slate-950 overflow-hidden relative">
            {tpl.demoUrl ? (
              <iframe
                src={tpl.demoUrl}
                title={tpl.name}
                className="w-full h-full border-0"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-slate-400">
                <img
                  src={tpl.previewImage}
                  alt={tpl.name}
                  className="max-h-[70%] max-w-full object-contain rounded-xl shadow-lg mb-4"
                />
                <h4 className="text-lg font-bold text-white mb-1">{tpl.name}</h4>
                <p className="text-xs text-slate-400 max-w-md">{tpl.description}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
