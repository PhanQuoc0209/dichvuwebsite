import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/context/AppContext';
import DuskSceneCanvas from '@/components/DuskSceneCanvas';
import KoiFishCursor from '@/components/KoiFishCursor';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LiveDemoModal from '@/components/LiveDemoModal';
import CheckoutModal from '@/components/CheckoutModal';
import ConsultationModal from '@/components/ConsultationModal';
import QuickContactFloating from '@/components/QuickContactFloating';
import Toast from '@/components/Toast';

export const metadata: Metadata = {
  title: 'THWEBSHOP & Nectarline — Thiết Kế Website Chuyên Nghiệp, Chuẩn SEO & Marketplace',
  description:
    'THWEBSHOP & Nectarline Studio: Thiết kế website chuyên nghiệp, chuẩn SEO, website bán hàng e-commerce, landing page chuyển đổi, ứng dụng và phần mềm theo yêu cầu. Báo giá trọn gói minh bạch, tặng tên miền và hosting.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-[#0d0830] text-[#f4f2ff] min-h-screen selection:bg-[#6f78ff]/30 selection:text-white relative">
        <AppProvider>
          {/* Fixed scene background stack (dusk lotus pond canvas & ethereal koi) */}
          <DuskSceneCanvas />

          {/* Interactive Mouse-Following Crystal Koi Fish & Ripples */}
          <KoiFishCursor />

          {/* Navigation Bar */}
          <Navbar />

          {/* Main Content Area */}
          <main className="relative z-10 min-h-screen flex flex-col pt-20">
            {children}
          </main>

          {/* Global Footer */}
          <Footer />

          {/* Floating Action Suite (Zalo, Hotline, Tư Vấn, Tiền Tệ) */}
          <QuickContactFloating />

          {/* Modals & Portals */}
          <LiveDemoModal />
          <CheckoutModal />
          <ConsultationModal />
          <Toast />
        </AppProvider>
      </body>
    </html>
  );
}
