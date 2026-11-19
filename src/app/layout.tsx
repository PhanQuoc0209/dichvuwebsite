import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/context/AppContext';
import DuskSceneCanvas from '@/components/DuskSceneCanvas';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LiveDemoModal from '@/components/LiveDemoModal';
import CheckoutModal from '@/components/CheckoutModal';
import ConsultationModal from '@/components/ConsultationModal';
import QuickContactFloating from '@/components/QuickContactFloating';
import Toast from '@/components/Toast';

export const metadata: Metadata = {
  title: 'pvq.web — Kho Mẫu Website & Phần Mềm Cao Cấp 2026',
  description:
    'pvq.web: Nền tảng thiết kế website chuyên nghiệp, chuẩn SEO, website bán hàng e-commerce, landing page chuyển đổi, ứng dụng và phần mềm theo yêu cầu. Báo giá trọn gói minh bạch, tặng tên miền và hosting.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="scroll-smooth">
      <body className="bg-[#0d0830] text-[#f4f2ff] min-h-screen selection:bg-[#6f78ff]/30 selection:text-white relative antialiased">
        <AppProvider>
          {/* Fixed scene background stack (dusk lotus pond canvas & ethereal koi) */}
          <DuskSceneCanvas />

          {/* Navigation Bar */}
          <Navbar />

          {/* Main Content Area */}
          <main className="relative z-10 min-h-screen flex flex-col pt-16 sm:pt-20 bg-transparent">
            {children}
          </main>

          {/* Global Footer */}
          <Footer />

          {/* Floating Action Suite (Zalo, Hotline, Messenger, Email) */}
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
