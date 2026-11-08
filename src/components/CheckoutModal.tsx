'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { 
  X, Check, ShieldCheck, Sparkles, CreditCard, Lock, 
  Globe, Server, CheckCircle2, Gift, QrCode 
} from 'lucide-react';

export default function CheckoutModal() {
  const router = useRouter();
  const { 
    checkoutIntent, 
    closeCheckout, 
    currentUser, 
    createOrder, 
    addNewWebsiteDeployment, 
    formatPrice,
    currency,
    showToast 
  } = useApp();
  
  const [domainName, setDomainName] = useState('');
  const [phone, setPhone] = useState('0912 345 678');
  const [paymentMethod, setPaymentMethod] = useState<'vietqr' | 'card'>('vietqr');
  const [submitting, setSubmitting] = useState(false);
  const [completed, setCompleted] = useState(false);

  if (!checkoutIntent) return null;

  const { template, type } = checkoutIntent;
  const isRental = type === 'rental';

  const priceVND = template.priceVND;
  const priceUSD = template.purchasePrice;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    setTimeout(() => {
      // 1. Create order
      const orderId = createOrder({
        type: isRental ? 'rental' : 'purchase',
        itemId: template.id,
        itemName: `Mẫu Website ${template.name} (${isRental ? 'Thuê Hàng Tháng' : 'Sở Hữu Trọn Gói'})`,
        amount: priceUSD,
        amountVND: priceVND,
        currency: currency,
        billingInterval: isRental ? 'monthly' : 'one_time',
        status: 'paid',
        customerEmail: currentUser.email,
        customerName: currentUser.name
      });

      // 2. Deploy customer website
      const domain = domainName.trim() ? domainName.trim() : `${template.slug}.thwebshop.vn`;
      addNewWebsiteDeployment({
        templateId: template.id,
        name: `${currentUser.company || currentUser.name} - ${template.name}`,
        category: template.category,
        domain: domain.includes('.') ? domain : `${domain}.vn`,
        type: isRental ? 'rental' : 'purchase',
        status: 'deploying',
        planName: `${template.name} Gói Bản Quyền`,
        billingCycle: 'monthly',
        renewalDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        priceVND: priceVND,
        sslActive: true,
        deploymentUrl: `https://${domain.replace(/\.[^/.]+$/, '')}.thwebshop.vn`,
        thumbnail: template.previewImage
      });

      setSubmitting(false);
      setCompleted(true);

      setTimeout(() => {
        closeCheckout();
        setCompleted(false);
        router.push('/dashboard');
        showToast('Website của bạn đang được khởi tạo tự động trong Bàn làm việc!');
      }, 2000);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl rounded-3xl glass-surface border border-[var(--line-strong)] shadow-2xl overflow-hidden text-[var(--ink)]">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[var(--line)] flex items-center justify-between bg-[#140c44]/70">
          <div className="flex items-center gap-3">
            <span className="logo-orb !w-6 !h-6" />
            <div>
              <h3 className="text-base font-semibold text-white">
                Đặt Mua Mẫu Giao Diện Website
              </h3>
              <p className="text-xs text-[var(--accent-mint)] font-mono">
                {template.name} · {template.category}
              </p>
            </div>
          </div>
          <button
            onClick={closeCheckout}
            className="p-1 rounded-lg text-[var(--ink-3)] hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {completed ? (
          <div className="p-10 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[var(--accent-mint)]/20 border border-[var(--accent-mint)]/40 flex items-center justify-center text-[var(--accent-mint)] mx-auto">
              <CheckCircle2 className="w-10 h-10 animate-pulse" />
            </div>
            <h4 className="text-2xl font-serif italic text-white">Xác Nhận Đơn Hàng Thành Công!</h4>
            <p className="text-xs text-[var(--ink-2)] max-w-sm mx-auto leading-relaxed">
              Cảm ơn quý khách. Hệ thống đang tiến hành gắn tên miền và kích hoạt hosting cho website <strong>{template.name}</strong>. Đang chuyển hướng về Dashboard...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {/* Template Summary Banner */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
              <div>
                <span className="text-[11px] font-mono uppercase text-[var(--peri-2)] block">
                  Bản quyền mã nguồn trọn gói
                </span>
                <span className="text-base font-medium text-white">{template.name}</span>
                <span className="text-[11px] text-[var(--ink-3)] block mt-0.5">Kích hoạt & bàn giao trong 24 giờ</span>
              </div>
              <div className="text-right">
                <div className="text-2xl font-mono font-bold text-[var(--accent-mint)]">
                  {formatPrice(priceVND, priceUSD)}
                </div>
                {template.originalPriceVND && (
                  <div className="text-[11px] font-mono text-[var(--ink-3)] line-through">
                    {formatPrice(template.originalPriceVND)}
                  </div>
                )}
              </div>
            </div>

            {/* Promo Gifts Included */}
            <div className="p-3.5 rounded-xl bg-purple-950/30 border border-[var(--accent-mint)]/30 space-y-1.5">
              <span className="text-xs font-mono text-[var(--accent-mint)] font-semibold flex items-center gap-1.5">
                <Gift className="w-4 h-4" /> Quà Tặng Khuyến Mãi Đính Kèm (Miễn Phí):
              </span>
              <ul className="text-xs text-[var(--ink-2)] space-y-1">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[var(--accent-mint)]" />
                  <span>Tặng Tên miền quốc tế .com 1 năm</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[var(--accent-mint)]" />
                  <span>Tặng Hosting SSD NVMe Cloud tốc độ cao 1 năm</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[var(--accent-mint)]" />
                  <span>Cài đặt bảo mật SSL Let's Encrypt trọn đời</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[var(--accent-mint)]" />
                  <span>Hỗ trợ thay đổi thông tin liên hệ, logo & hướng dẫn quản trị</span>
                </li>
              </ul>
            </div>

            {/* Target domain selection */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase tracking-wider text-[var(--ink-3)] flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-[var(--peri-2)]" />
                <span>Tên miền bạn muốn đăng ký hoặc kết nối (Tùy chọn)</span>
              </label>
              <input
                type="text"
                placeholder="e.g. cuahangcuaban.com (hoặc để trống để nhận subdomain miễn phí)"
                value={domainName}
                onChange={(e) => setDomainName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white placeholder-[var(--ink-3)] focus:border-[var(--peri)] focus:outline-none"
              />
            </div>

            {/* Phone for support */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase tracking-wider text-[var(--ink-3)]">
                Số điện thoại / Zalo nhận bàn giao quản trị *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/15 text-xs text-white focus:border-[var(--peri)] focus:outline-none"
              />
            </div>

            {/* Payment method selector */}
            <div className="space-y-2">
              <label className="text-xs font-mono uppercase text-[var(--ink-3)]">
                Phương thức thanh toán
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('vietqr')}
                  className={`p-3 rounded-xl border text-left text-xs transition-all flex items-center gap-2.5 ${
                    paymentMethod === 'vietqr'
                      ? 'bg-[var(--accent-mint)]/10 border-[var(--accent-mint)] text-white shadow-md'
                      : 'bg-white/5 border-white/10 text-[var(--ink-2)] hover:bg-white/10'
                  }`}
                >
                  <QrCode className="w-4 h-4 text-[var(--accent-mint)]" />
                  <div>
                    <div className="font-semibold text-white">Quét Mã VietQR</div>
                    <div className="text-[10px] text-[var(--ink-3)]">Chuyển khoản tự động 24/7</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-3 rounded-xl border text-left text-xs transition-all flex items-center gap-2.5 ${
                    paymentMethod === 'card'
                      ? 'bg-[var(--peri)]/20 border-[var(--peri)] text-white shadow-md'
                      : 'bg-white/5 border-white/10 text-[var(--ink-2)] hover:bg-white/10'
                  }`}
                >
                  <CreditCard className="w-4 h-4 text-[var(--peri-2)]" />
                  <div>
                    <div className="font-semibold text-white">Thẻ Visa / Master / MoMo</div>
                    <div className="text-[10px] text-[var(--ink-3)]">Cổng thanh toán bảo mật</div>
                  </div>
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={closeCheckout}
                className="flex-1 py-3 rounded-xl border border-white/15 text-xs font-medium text-[var(--ink-2)] hover:text-white hover:bg-white/5 transition-colors"
              >
                Đóng
              </button>

              <button
                type="submit"
                disabled={submitting}
                className="flex-[2] py-3 rounded-xl bg-[var(--peri)] hover:bg-[var(--peri-2)] text-white text-xs font-semibold shadow-lg shadow-[var(--peri)]/40 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {submitting ? (
                  <span>Đang xử lý kích hoạt...</span>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-[var(--accent-mint)]" />
                    <span>Xác Nhận Đặt Mẫu ({formatPrice(priceVND, priceUSD)})</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
