'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { X, CheckCircle2, Phone, Mail, Sparkles, Send, Gift, ShieldCheck } from 'lucide-react';

export default function ConsultationModal() {
  const { consultationModalOpen, closeConsultation, showToast } = useApp();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceType, setServiceType] = useState('Thiết Kế Website');
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!consultationModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast(`Yêu cầu tư vấn của bạn đã được tiếp nhận! Chuyên viên sẽ liên hệ qua Zalo/SĐT: ${phone}`);
    setTimeout(() => {
      setSubmitted(false);
      closeConsultation();
      setFullName('');
      setPhone('');
      setEmail('');
      setNote('');
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-3xl glass-surface border border-[var(--line-strong)] shadow-2xl overflow-hidden text-[var(--ink)]">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[var(--line)] flex items-center justify-between bg-[#140c44]/70">
          <div className="flex items-center gap-2.5">
            <span className="logo-orb !w-6 !h-6" />
            <div>
              <h3 className="text-base font-semibold text-white">
                Nhận Tư Vấn Giải Pháp Miễn Phí
              </h3>
              <p className="text-[11px] font-mono text-[var(--accent-mint)]">
                THWEBSHOP Studio® · Phản hồi trong 15 phút
              </p>
            </div>
          </div>
          <button
            onClick={closeConsultation}
            className="p-1 rounded-lg text-[var(--ink-3)] hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-10 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[var(--accent-mint)]/20 border border-[var(--accent-mint)]/40 flex items-center justify-center text-[var(--accent-mint)] mx-auto">
              <CheckCircle2 className="w-10 h-10 animate-pulse" />
            </div>
            <h4 className="text-2xl font-serif italic text-white">Yêu Cầu Đã Gửi Thành Công!</h4>
            <p className="text-xs text-[var(--ink-2)] max-w-sm mx-auto leading-relaxed">
              Cảm ơn <strong>{fullName}</strong>. Chuyên viên tư vấn của THWEBSHOP sẽ gọi điện hoặc nhắn tin Zalo qua số <strong>{phone}</strong> để hỗ trợ giải pháp và gửi bảng báo giá chi tiết.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {/* Promo banner */}
            <div className="p-3.5 rounded-xl bg-gradient-to-r from-purple-950/40 to-emerald-950/40 border border-[var(--accent-mint)]/30 flex items-start gap-3">
              <Gift className="w-5 h-5 text-[var(--accent-mint)] shrink-0 mt-0.5" />
              <div className="text-xs">
                <span className="font-semibold text-white block">Ưu Đãi Đặc Biệt Khi Đặt Hàng Hôm Nay:</span>
                <span className="text-[var(--ink-2)] text-[11px]">
                  Tặng Tên miền .com + Hosting SSD NVMe 1 năm + Cài đặt SSL miễn phí trọn đời!
                </span>
              </div>
            </div>

            <div>
              <label className="text-xs font-mono uppercase text-[var(--ink-3)] block mb-1">
                Dịch vụ bạn đang quan tâm *
              </label>
              <select
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#140c48] border border-white/15 text-xs text-white focus:border-[var(--peri)] focus:outline-none"
              >
                <option value="Tạo Landing Page">Tạo Landing Page Chuyển Đổi (Từ 1.800.000 đ)</option>
                <option value="Thiết Kế Web">Thiết Kế Website Doanh Nghiệp Chuẩn SEO (Từ 3.500.000 đ)</option>
                <option value="Website Bán Hàng">Thiết Kế Website Bán Hàng E-Commerce (Từ 5.500.000 đ)</option>
                <option value="Thiết Kế App">Lập Trình Web App / Phần Mềm Quản Lý POS (Từ 8.000.000 đ)</option>
                <option value="Cần tư vấn">Tư Vấn Giải Pháp Công Nghệ (Miễn Phí)</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-mono uppercase text-[var(--ink-3)] block mb-1">
                  Họ và tên của bạn *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Nguyễn Văn A"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/15 text-xs text-white focus:border-[var(--peri)] focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-mono uppercase text-[var(--ink-3)] block mb-1">
                  Số điện thoại / Zalo *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 0912 345 678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/15 text-xs text-white focus:border-[var(--peri)] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-mono uppercase text-[var(--ink-3)] block mb-1">
                Email nhận báo giá (Tùy chọn)
              </label>
              <input
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/15 text-xs text-white focus:border-[var(--peri)] focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-mono uppercase text-[var(--ink-3)] block mb-1">
                Nhu cầu hoặc tính năng cần tư vấn thêm
              </label>
              <textarea
                rows={2}
                placeholder="Mô tả ngành nghề, sản phẩm kinh doanh hoặc mẫu web bạn thích..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/15 text-xs text-white focus:border-[var(--peri)] focus:outline-none leading-relaxed"
              />
            </div>

            <button
              type="submit"
              className="w-full btn-primary justify-center !h-12 !text-xs shadow-lg shadow-[var(--peri)]/40 mt-2"
            >
              <Send className="w-4 h-4" />
              <span>Gửi Yêu Cầu Tư Vấn & Nhận Ưu Đãi</span>
            </button>

            <div className="text-center text-[10px] font-mono text-[var(--ink-3)] flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent-mint)]" />
              <span>Bảo mật thông tin 100% · Cam kết không spam</span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
