'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { X, Phone, MessageCircle, Lock, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function ConsultationModal() {
  const { consultationModalOpen, closeConsultation, selectedConsultationTemplate, templates, formatPrice, showToast } = useApp();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!consultationModalOpen) return null;

  const tpl = selectedConsultationTemplate || templates[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast(`Đã nhận yêu cầu tư vấn mẫu "${tpl?.name || 'Website'}". Chúng tôi sẽ liên hệ qua SĐT ${phone}!`);
    setTimeout(() => {
      setSubmitted(false);
      closeConsultation();
      setFullName('');
      setPhone('');
      setEmail('');
      setNote('');
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl rounded-2xl bg-[#141416] border border-white/15 shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 animate-in zoom-in-95 duration-200">
        
        {/* LEFT PANEL: MẪU BẠN ĐÃ CHỌN (MATCHING SEC_46.JPG) */}
        <div className="md:col-span-5 bg-[#1a1a1d] p-6 sm:p-7 border-b md:border-b-0 md:border-r border-white/10 flex flex-col justify-between">
          <div className="space-y-4">
            {/* Header tag */}
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
              <span className="w-2.5 h-2.5 rounded-sm bg-lime-400 inline-block" />
              <span>Mẫu bạn đã chọn</span>
            </div>

            {/* Mockup Card */}
            <div className="rounded-xl overflow-hidden bg-black/60 border border-white/15 shadow-lg">
              {/* Browser mockup bar */}
              <div className="bg-[#242428] px-3 py-1.5 flex items-center gap-2 border-b border-white/10">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-[#ff5f56]" />
                  <div className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
                  <div className="w-2 h-2 rounded-full bg-[#27c93f]" />
                </div>
                <div className="flex items-center gap-1 text-[10px] font-mono text-slate-400 truncate max-w-[180px]">
                  <Lock className="w-2.5 h-2.5 text-emerald-400 shrink-0" />
                  <span className="truncate">{tpl?.domainPreview || `${tpl?.slug || 'demo'}.pvq.web`}</span>
                </div>
              </div>

              {/* Preview Image */}
              <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                {tpl?.previewImage ? (
                  <img
                    src={tpl.previewImage}
                    alt={tpl.name}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs text-slate-500">
                    Preview Screen
                  </div>
                )}
              </div>
            </div>

            {/* Template Info */}
            <div className="space-y-1.5 pt-2">
              <h4 className="text-lg font-bold text-white tracking-tight">
                {tpl?.name}
              </h4>
              <div className="flex items-baseline gap-2.5 flex-wrap">
                <span className="text-xl font-extrabold text-lime-400">
                  {formatPrice(tpl?.priceVND || 1105000)}
                </span>
                {tpl?.originalPriceVND && (
                  <span className="text-xs text-slate-400 line-through">
                    {formatPrice(tpl.originalPriceVND)}
                  </span>
                )}
                {tpl?.discountPercent ? (
                  <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-lime-500/20 text-lime-400 border border-lime-500/30">
                    Ưu đãi -{tpl.discountPercent}%
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-lime-500/20 text-lime-400 border border-lime-500/30">
                    Ưu đãi -15%
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Bottom Fast Contact */}
          <div className="pt-6 space-y-2.5 border-t border-white/10 mt-6">
            <span className="text-xs text-slate-400 font-medium block">Cần tư vấn ngay?</span>
            <div className="grid grid-cols-2 gap-2">
              <a
                href="tel:0981427229"
                className="py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-lime-400" />
                <span>0981.427.229</span>
              </a>
              <a
                href="https://zalo.me/0981427229"
                target="_blank"
                rel="noreferrer"
                className="py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-blue-400" />
                <span>Chat Zalo</span>
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: FORM TƯ VẤN (MATCHING SEC_46.JPG WHITE CLEAN FORM) */}
        <div className="md:col-span-7 bg-white p-6 sm:p-8 text-slate-900 relative flex flex-col justify-between">
          <button
            onClick={closeConsultation}
            className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          {submitted ? (
            <div className="py-16 text-center space-y-3">
              <div className="w-14 h-14 rounded-full bg-lime-100 text-lime-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Tiếp Nhận Thành Công!</h3>
              <p className="text-sm text-slate-600 max-w-sm mx-auto">
                Cảm ơn <strong>{fullName || 'Quý khách'}</strong>. Đội ngũ kỹ thuật pvq.web sẽ gọi điện tư vấn và gửi demo trực tiếp qua số <strong>{phone}</strong> trong ít phút!
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                  Nhận tư vấn mẫu {tpl?.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Để lại thông tin, pvq.web sẽ liên hệ lại sớm nhất.
                </p>
              </div>

              {/* Input: Họ và Tên */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Họ và Tên <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Nhập Tên của Bạn..."
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-slate-900 text-sm placeholder:text-slate-400 focus:border-lime-500 focus:ring-1 focus:ring-lime-500 focus:outline-none transition-colors"
                />
              </div>

              {/* Two columns: Số Điện Thoại & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Số Điện Thoại <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="Nhập Số Điện Thoại của Bạn..."
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-slate-900 text-sm placeholder:text-slate-400 focus:border-lime-500 focus:ring-1 focus:ring-lime-500 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="Nhập Email của Bạn..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-slate-900 text-sm placeholder:text-slate-400 focus:border-lime-500 focus:ring-1 focus:ring-lime-500 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Textarea: Ghi chú */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Ghi chú
                </label>
                <textarea
                  rows={3}
                  placeholder="Nhập Yêu Cầu và Mong Muốn của Bạn..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-slate-900 text-sm placeholder:text-slate-400 focus:border-lime-500 focus:ring-1 focus:ring-lime-500 focus:outline-none transition-colors resize-none"
                />
              </div>

              {/* Submit Button (Exact lime green button with arrow from sec_46.jpg) */}
              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="flex items-center rounded-lg bg-[#84cc16] hover:bg-[#94e016] text-slate-950 font-bold text-sm shadow-md transition-all group overflow-hidden active:scale-95"
                >
                  <span className="px-5 py-2.5">Gửi Yêu Cầu</span>
                  <span className="bg-slate-950 text-white px-3 py-2.5 flex items-center justify-center group-hover:bg-black transition-colors">
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
