import { WebsiteTemplate, WebsitePackage, ShowcaseProject, CustomProject, CustomerWebsite, Order, UserProfile } from './types';

// ==========================================
// 1. TEMPLATE MARKETPLACE (CLONED FROM THWEBSHOP & STUDIO)
// ==========================================
export const INITIAL_TEMPLATES: WebsiteTemplate[] = [
  // --- THWEBSHOP EXACT TEMPLATES ---
  {
    id: 'th-fashion-store',
    slug: 'fashion-store',
    name: 'Fashion Store',
    category: 'E-commerce',
    tagline: 'Giao diện website bán hàng thời trang, phụ kiện & thời trang cao cấp.',
    description: 'Thiết kế chuẩn UI/UX phong cách hiện đại, tối ưu trải nghiệm mua sắm trên mobile, tích hợp giỏ hàng và đặt hàng nhanh.',
    fullDescription: 'Mẫu website Fashion Store được thiết kế chuyên biệt cho các shop thời trang, thương hiệu may mặc, giày dép và phụ kiện. Tối ưu hóa chuyển đổi với bộ lọc sản phẩm thông minh, giỏ hàng mượt mà, hỗ trợ thanh toán chuyển khoản quét mã VietQR và quản lý đơn hàng dễ dàng.',
    priceVND: 750000,
    originalPriceVND: 1500000,
    rentalPriceMonthly: 35,
    rentalPriceAnnual: 29,
    purchasePrice: 290,
    previewImage: 'https://thwebshop.com/frontend/assets/img/template-1.webp',
    galleryImages: [
      'https://thwebshop.com/frontend/assets/img/template-1.webp',
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop'
    ],
    features: [
      'Giao diện tương thích 100% Mobile & Tablet',
      'Giỏ hàng & Đặt hàng nhanh không cần đăng nhập',
      'Tích hợp thanh toán Chuyển khoản QR / MoMo',
      'Bộ lọc size, màu sắc, danh mục sản phẩm',
      'Tối ưu chuẩn SEO Google & Tốc độ tải trang cao',
      'Trang quản trị sản phẩm tiếng Việt dễ dùng'
    ],
    promoGifts: [
      'Tặng Tên miền quốc tế .com 1 năm',
      'Tặng Hosting SSD NVMe tốc độ cao 1 năm',
      'Cài đặt chứng chỉ SSL miễn phí trọn đời',
      'Hỗ trợ đổi logo, màu sắc, hotline miễn phí'
    ],
    includedPages: ['Trang chủ', 'Cửa hàng / Danh mục', 'Chi tiết sản phẩm', 'Giỏ hàng & Thanh toán', 'Về thương hiệu', 'Liên hệ & Bản đồ'],
    techStack: ['Next.js 15', 'Tailwind CSS', 'TypeScript', 'VietQR Engine'],
    integrations: ['VietQR', 'MoMo', 'Zalo Chat', 'Google Analytics 4'],
    rating: 4.95,
    reviewsCount: 68,
    isFeatured: true,
    isPopular: true,
    deliveryRental: '24 Giờ kích hoạt',
    deliveryPurchase: 'Bàn giao mã nguồn ngay lập tức',
    accentColor: '#ff8fd8',
    badgeText: 'Bán Chạy Nhất',
    demoUrl: '/demos/fashion-store.html',
    demoType: 'ecommerce'
  },
  {
    id: 'tpl-maison-vell',
    slug: 'maison-vell',
    name: 'Maison Vell — Runway Depth Lookbook',
    category: 'E-commerce',
    tagline: 'Lookbook thời trang 3D chiều sâu sàn diễn, tương tác kéo cuộn vô cực.',
    description: 'Bố cục 6 người mẫu đứng hàng dọc mờ dần vào không gian 3D, kéo chuột hoặc lướt phím để sải bước, sản phẩm và giá cuộn đồng bộ mượt mà.',
    fullDescription: 'Maison Vell tái định nghĩa trải nghiệm Lookbook thời trang cao cấp bằng công nghệ Runway Depth độc quyền: 6 người mẫu được crop chuẩn xác từ sprite sheet trong suốt, định vị trên 7 mốc chiều sâu depth (-1 đến 5). Khi người xem kéo chuột hoặc cuộn trang, dàn người mẫu sải bước về phía trước mượt mà theo hàm easing vật lý, đi kèm cột sản phẩm và bảng giá cuộn nhịp nhàng tương ứng.',
    priceVND: 1450000,
    originalPriceVND: 2900000,
    rentalPriceMonthly: 49,
    rentalPriceAnnual: 39,
    purchasePrice: 450,
    previewImage: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261102_042056_1a704ff7-b0e5-4a9f-bbda-62392b819fb6.png&w=1200&q=85',
    galleryImages: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261102_042056_1a704ff7-b0e5-4a9f-bbda-62392b819fb6.png&w=1200&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261102_042057_080e85b0-b4aa-4072-8eb9-2304c7baf42b.png&w=1200&q=85'
    ],
    features: [
      'Công nghệ Runway Depth 3D với 6 người mẫu tương tác',
      'Cột sản phẩm 12 items cuộn vô tận đồng bộ theo look',
      'Bộ đếm Look số tự động lăn mượt mà góc màn hình',
      'Cơ chế kéo chuột (drag & flick) hoặc phím mũi tên',
      'Sprite sheet 2 hình ảnh siêu nhẹ, tốc độ load < 1s',
      'Tích hợp tính năng đặt may đo & liên hệ mua hàng VIP'
    ],
    promoGifts: [
      'Tặng Tên miền quốc tế .com 1 năm',
      'Tặng Hosting SSD NVMe tốc độ cao 1 năm',
      'Cài đặt chứng chỉ SSL Let\'s Encrypt trọn đời',
      'Hỗ trợ thay ảnh bộ sưu tập & logo thương hiệu riêng'
    ],
    includedPages: ['Interactive Runway Hero', 'Product Rail Stream', 'Look Detail Modal', 'Bespoke Order Consultation', 'Lookbook Archive'],
    techStack: ['SVG Sprite Mapping', 'Exponential Easing Math', 'Michroma & Inter Fonts', 'Next.js 15'],
    integrations: ['VietQR Pro', 'Instagram Lookbook Sync', 'Zalo Official Account', 'Google Analytics 4'],
    rating: 4.98,
    reviewsCount: 52,
    isFeatured: true,
    isPopular: true,
    deliveryRental: '24 Giờ kích hoạt',
    deliveryPurchase: 'Bàn giao trọn gói mã nguồn',
    accentColor: '#16191f',
    badgeText: 'Mẫu 3D Runway',
    demoUrl: '/demos/maison-vell.html',
    demoType: 'maison-vell'
  },
  {
    id: 'tpl-offcut-streetwear',
    slug: 'offcut-streetwear',
    name: 'Offcut — 3D Clothing Rail Streetwear',
    category: 'E-commerce',
    tagline: 'Giao diện streetwear darkwear độc bản với sào treo quần áo 3D xoay thực tế.',
    description: 'Sào kim loại chrome sáng bóng với 10 trang phục treo nghiêng 3D rotateY(-74deg), xoay 0deg đối diện người dùng khi hover và nhấc sản phẩm xem chi tiết.',
    fullDescription: 'Mẫu website thời trang đường phố Offcut Streetwear tái hiện trải nghiệm lựa đồ tại sào treo quần áo trong store cao cấp với công nghệ CSS 3D Transforms (perspective 900px). Khi di chuột, trang phục tự xoay mặt chính diện và đẩy các món bên cạnh tạo khoảng trống 86px. Nhấp vào bất kỳ mẫu nào để nhấc bổng khỏi sào đồ thành màn hình xem chi tiết với hiệu ứng mượt mà tuyệt đối.',
    priceVND: 1650000,
    originalPriceVND: 3200000,
    rentalPriceMonthly: 55,
    rentalPriceAnnual: 45,
    purchasePrice: 490,
    previewImage: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261107_130252_7b1b8485-d5c5-440c-8921-f5ae01054c6a.png&w=1200&q=90',
    galleryImages: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261107_130252_7b1b8485-d5c5-440c-8921-f5ae01054c6a.png&w=1200&q=90'
    ],
    features: [
      'Sào treo đồ Chrome 3D thật với 10 sản phẩm xoay tương tác',
      'Cơ chế tự động đẩy giãn trang phục bên cạnh 86px khi hover',
      'Hiệu ứng nhấc mẫu (Lift Animation) vào chi tiết cực mượt',
      'Chuyển đổi phím mũi tên ← → và phím Enter mở đồ',
      'Dải chữ chạy Marquee đỏ phong cách streetwear đặc trưng',
      'Tối ưu hóa giỏ hàng và thanh toán VietQR quét mã tức thì'
    ],
    promoGifts: [
      'Tặng Tên miền quốc tế .com 1 năm',
      'Tặng Hosting SSD NVMe tốc độ cao 1 năm',
      'Chứng chỉ bảo mật SSL Let\'s Encrypt',
      'Hỗ trợ upload 10 sản phẩm Streetwear ban đầu'
    ],
    includedPages: ['Interactive 3D Clothing Rail Hero', 'Drop Detail Layer', 'Drop Countdown Timer', 'VietQR Checkout Flow', 'Store Locator'],
    techStack: ['Real CSS 3D Transforms', 'Exact SVG Clip Polygons', 'UnifrakturMaguntia Font', 'Next.js 15'],
    integrations: ['VietQR Pro', 'MoMo', 'Instagram Feed', 'Zalo CSKH'],
    rating: 4.99,
    reviewsCount: 74,
    isFeatured: true,
    isPopular: true,
    deliveryRental: '24 Giờ kích hoạt',
    deliveryPurchase: 'Bàn giao mã nguồn ngay',
    accentColor: '#b3121b',
    badgeText: 'Streetwear Hot',
    demoUrl: '/demos/offcut.html',
    demoType: 'offcut'
  },
  {
    id: 'tpl-offcut-atelier',
    slug: 'offcut-atelier',
    name: 'Offcut Atelier — Limited Run Archive',
    category: 'E-commerce',
    tagline: 'Phiên bản Haute Couture cao cấp phong cách Noir & Champagne Gold sang trọng.',
    description: 'Bản nâng cấp độc quyền cho các nhà mốt may đo bespoke, sào kim loại ánh vàng đồng sang trọng và cơ chế đặt lịch thử đồ Private Fitting.',
    fullDescription: 'Offcut Atelier mang đến không gian mua sắm thời trang xa xỉ đẳng cấp hoàng gia đen bóng (Noir & Champagne Gold). Tích hợp toàn bộ engine sào treo đồ 3D tương tác thế hệ mới, tối ưu cho các bộ sưu tập giới hạn (Limited Archive Pieces), đi kèm nút Inquire Archive Piece và đặt lịch Private Salon trải nghiệm thực tế.',
    priceVND: 1850000,
    originalPriceVND: 3800000,
    rentalPriceMonthly: 59,
    rentalPriceAnnual: 49,
    purchasePrice: 550,
    previewImage: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261107_130252_7b1b8485-d5c5-440c-8921-f5ae01054c6a.png&w=1200&q=90',
    galleryImages: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261107_130252_7b1b8485-d5c5-440c-8921-f5ae01054c6a.png&w=1200&q=90'
    ],
    features: [
      'Phong cách Noir & Gold hoàng gia chuẩn Haute Couture',
      'Sào đồ mạ kim loại Obsidian & Gold với 10 thiết kế độc bản',
      'Hiệu ứng nhấc mẫu phóng to kiểm tra form dáng & chất liệu',
      'Tích hợp form đặt lịch thử đồ Private Salon & May đo riêng',
      'Font chữ Instrument Serif Ý cổ điển & Blackletter huyền bí',
      'Bàn giao mã nguồn sạch, tối ưu SEO thương hiệu xa xỉ'
    ],
    promoGifts: [
      'Tặng Tên miền quốc tế .com 1 năm',
      'Tặng Hosting SSD NVMe tốc độ cao 1 năm',
      'Chứng chỉ bảo mật SSL Let\'s Encrypt',
      'Hỗ trợ thiết kế banner theo concept bộ sưu tập'
    ],
    includedPages: ['Archive 3D Runway Rack', 'Haute Couture Detail Layer', 'Private Fitting Appointment Form', 'Lookbook Collection', 'Salon Story & Heritage'],
    techStack: ['Real CSS 3D', 'Cinzel & Instrument Serif Fonts', 'Next.js 15', 'Tailwind CSS'],
    integrations: ['VietQR VIP', 'Private Fitting Booking Engine', 'Zalo Official VIP', 'Google Analytics 4'],
    rating: 4.97,
    reviewsCount: 39,
    isFeatured: true,
    isPopular: false,
    deliveryRental: '24 Giờ kích hoạt',
    deliveryPurchase: 'Bàn giao mã nguồn ngay',
    accentColor: '#e2be78',
    badgeText: 'Haute Couture',
    demoUrl: '/demos/offcut-atelier.html',
    demoType: 'offcut-atelier'
  },
  {
    id: 'tpl-virtual-fit',
    slug: 'virtual-fit',
    name: 'VirtualFit: Spatial Try-On Arc',
    category: 'E-commerce',
    tagline: 'Phòng thử đồ ảo phong cách không gian visionOS với hiệu ứng quét ánh sáng laser.',
    description: 'Vòng cung thẻ đồ kính mờ 3D lượn quanh người mẫu, quét vệt sáng scan line 950ms cực ảo khi chọn đồ, thẻ mua hàng rolling text hiện đại.',
    fullDescription: 'VirtualFit mang tầm nhìn tương lai của Apple VisionOS vào website bán lẻ thời trang: không gian phòng khách Scandinavian mờ ảo, người mẫu đứng giữa chữ FIT khổng lồ. Vòng cung 10 thẻ sản phẩm kính mờ (frosted glass) cong 3D nhấp nhô nhẹ nhàng, xoay lướt mượt mà. Khi chọn trang phục, tia laser scanline quét dọc cơ thể người mẫu thay trang phục trong tích tắc, đồng bộ bảng thông số chọn size và màu sắc.',
    priceVND: 1950000,
    originalPriceVND: 3900000,
    rentalPriceMonthly: 65,
    rentalPriceAnnual: 52,
    purchasePrice: 590,
    previewImage: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261104_080623_c94c85a3-23d5-4a0c-afff-41be1b5b8191.png&w=1200&q=85',
    galleryImages: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261104_080623_c94c85a3-23d5-4a0c-afff-41be1b5b8191.png&w=1200&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261104_080717_e02cb856-b812-4c9b-9b86-8a741c7f65eb.png&w=1200&q=85'
    ],
    features: [
      'Công nghệ thử đồ ảo Spatial Try-On chuẩn visionOS',
      'Vòng cung thẻ đồ Frosted Glass 3D nhấp nhô vật lý',
      'Hiệu ứng tia laser Scanline quét thay trang phục 950ms',
      'Con trỏ chuột biến hình thông minh (TRY ON / DRAG)',
      'Thẻ mua hàng kính mờ với chữ cuộn và chọn size chip tròn',
      'Tặng Tên miền quốc tế .com + Hosting SSD NVMe cao cấp'
    ],
    promoGifts: [
      'Tặng Tên miền quốc tế .com 1 năm',
      'Tặng Hosting SSD NVMe tốc độ cao 1 năm',
      'Chứng chỉ bảo mật SSL Let\'s Encrypt trọn đời',
      'Hỗ trợ tích hợp bộ sưu tập quần áo của shop'
    ],
    includedPages: ['Spatial Try-On Hero Experience', 'Lookbook Carousel', 'Interactive Sizing Guide', 'VietQR Checkout Flow', 'Customer Virtual Wardrobe'],
    techStack: ['VisionOS Glassmorphism', 'Web Animations API', 'Perspective 1300px Math', 'Next.js 15'],
    integrations: ['VietQR Thanh Toán', 'Zalo Official Account', 'Virtual Dressing Room Engine', 'Google Analytics 4'],
    rating: 4.99,
    reviewsCount: 88,
    isFeatured: true,
    isPopular: true,
    deliveryRental: '24 Giờ kích hoạt',
    deliveryPurchase: 'Bàn giao trọn gói mã nguồn',
    accentColor: '#3b82f6',
    badgeText: 'visionOS 3D Fit',
    demoUrl: '/demos/virtual-fit.html',
    demoType: 'virtual-fit'
  },
  {
    id: 'tpl-spin-product',
    slug: 'spin-product',
    name: 'Spin Product: 360° Drag-to-Rotate',
    category: 'E-commerce',
    tagline: 'Trải nghiệm xem đồ xoay 360° thực tế với clip turntable mượt mà và điểm ghim tương tác.',
    description: 'Xoay người mẫu 360 độ tự do bằng thao tác kéo chuột hoặc tự xoay sau 3s, 3 điểm ghim nhấp nháy chỉ chi tiết thiết kế và hiệu ứng bay vào giỏ hàng.',
    fullDescription: 'Mẫu website thời trang cao cấp OKTA/9 Spin Product đưa trải nghiệm mua sắm online lên tầm studio quốc tế: người mẫu xoay 360 độ góc nhìn thực tế với áo phao metallic silver topographic print. Khi người dùng buông tay, mô hình có quán tính trôi mượt và tự xoay sau 3 giây nghỉ. Mặt trước xuất hiện 3 điểm ghim Hotspot nhấp nháy nối đường chỉ trắng giải thích chi tiết túi, khóa zip, chất liệu. Nút Pre-order tạo hiệu ứng bay thẻ sản phẩm theo đường cong vào giỏ hàng cực kỳ sống động.',
    priceVND: 1750000,
    originalPriceVND: 3500000,
    rentalPriceMonthly: 55,
    rentalPriceAnnual: 45,
    purchasePrice: 520,
    previewImage: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261107_112151_ae5c9a8f-07da-4b83-8dd8-47c762a5dfc0.mp4&w=1200&q=85',
    galleryImages: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261107_112151_ae5c9a8f-07da-4b83-8dd8-47c762a5dfc0.mp4&w=1200&q=85'
    ],
    features: [
      'Video xoay 360 độ Turntable thực tế điều khiển bằng chuột',
      'Quán tính xoay vật lý mượt mà và chế độ tự xoay sau 3s',
      '3 Điểm ghim tương tác Hotspot giải thích chất liệu & khóa zip',
      'Thẻ thông tin cắt góc xéo phong cách Ticket độc đáo',
      'Hiệu ứng bay sản phẩm hình vòng cung vào giỏ hàng',
      'Bộ chọn kích cỡ Size selector trượt thanh highlight đen'
    ],
    promoGifts: [
      'Tặng Tên miền quốc tế .com 1 năm',
      'Tặng Hosting SSD NVMe tốc độ cao 1 năm',
      'Chứng chỉ bảo mật SSL Let\'s Encrypt',
      'Hỗ trợ cấu hình video xoay 360 cho sản phẩm shop'
    ],
    includedPages: ['Interactive 360 Turntable Hero', 'Product Specs & Materials Accordion', 'Size Guide Modal', 'Quick Pre-Order Bag Flow', 'Delivery & Returns Policy'],
    techStack: ['HTML5 Canvas 360 Player', 'IBM Plex Mono & Inter Tight', 'SVG Dynamic Connectors', 'Next.js 15'],
    integrations: ['VietQR Pro', 'MoMo', 'Zalo CSKH', 'Instagram Feed'],
    rating: 4.96,
    reviewsCount: 64,
    isFeatured: true,
    isPopular: true,
    deliveryRental: '24 Giờ kích hoạt',
    deliveryPurchase: 'Bàn giao mã nguồn ngay',
    accentColor: '#111111',
    badgeText: '360° Turntable',
    demoUrl: '/demos/spin-product.html',
    demoType: 'spin-product'
  },
  {
    id: 'tpl-try-the-look',
    slug: 'try-the-look',
    name: 'Try the Look. — Nike 3D Runway',
    category: 'E-commerce',
    tagline: 'Sàn diễn thời trang dạo phố chuẩn Nike với vòng quay người mẫu 3D và túi phối đồ riêng.',
    description: 'Vòng xoay 6 người mẫu đứng theo chiều sâu 3D ring, thanh tiến trình tự động nhảy 5s, bảng xem trọn bộ đồ "In this look" và nút mua combo tiết kiệm 10%.',
    fullDescription: 'Mẫu website thời trang thể thao streetwear đỉnh cao Try the Look lấy cảm hứng từ Nike Runway: 6 người mẫu đứng trên sân khấu trắng xếp theo vòng tròn 3D (3D ring mode), các nhân vật ở xa mờ dần tạo chiều sâu chân thực. Băng chuyền tự động chuyển sau mỗi 5 giây với thanh tiến trình 01-06 mượt mà. Cột bên phải liệt kê toàn bộ set đồ phối sẵn (giày, áo thun, hoodie), hỗ trợ chọn size ngay tại chỗ và mua trọn gói cả bộ (Complete the look) giảm 10%. Có sẵn cửa sổ Styling Bag lưu giữ danh sách phối đồ.',
    priceVND: 1850000,
    originalPriceVND: 3700000,
    rentalPriceMonthly: 59,
    rentalPriceAnnual: 49,
    purchasePrice: 560,
    previewImage: 'https://reel-ref-try-the-look.vercel.app/assets/original-look-1.webp',
    galleryImages: [
      'https://reel-ref-try-the-look.vercel.app/assets/original-look-1.webp',
      'https://reel-ref-try-the-look.vercel.app/assets/original-look-5.webp',
      'https://reel-ref-try-the-look.vercel.app/assets/original-look-4.webp'
    ],
    features: [
      'Sân khấu 3D Ring Runway với 12 mô hình chuyển động',
      'Thanh tiến trình 01-06 tự động chạy mượt mà mỗi 5s',
      'Cột phối đồ "In this look" với bộ chọn size trực tiếp',
      'Nút "Add full look to bag" mua combo cả set đồ giảm 10%',
      'Cửa sổ Styling Bag lưu giữ danh sách đồ đã chọn',
      'Hỗ trợ thao tác vuốt cảm ứng nhạy bén trên điện thoại'
    ],
    promoGifts: [
      'Tặng Tên miền quốc tế .com 1 năm',
      'Tặng Hosting SSD NVMe tốc độ cao 1 năm',
      'Chứng chỉ bảo mật SSL Let\'s Encrypt',
      'Hỗ trợ thay ảnh 6 bộ lookbook theo thương hiệu'
    ],
    includedPages: ['Interactive Runway Carousel', 'Look Product Drawer', 'Complete The Look Checkout', 'Styling Bag Shortlist', 'Brand Story'],
    techStack: ['Real 3D Ring Trigonometric Math', 'Spring Physics K=95', 'Helvetica & Inter', 'Next.js 15'],
    integrations: ['VietQR Pro', 'Shopify Hydrogen Style Bag', 'Zalo Official VIP', 'Google Analytics 4'],
    rating: 4.98,
    reviewsCount: 92,
    isFeatured: true,
    isPopular: true,
    deliveryRental: '24 Giờ kích hoạt',
    deliveryPurchase: 'Bàn giao mã nguồn ngay',
    accentColor: '#151413',
    badgeText: 'Nike Streetwear',
    demoUrl: '/demos/try-the-look.html',
    demoType: 'try-the-look'
  },
  {
    id: 'th-interior-living',
    slug: 'interior-living',
    name: 'Interior Living',
    category: 'Business',
    tagline: 'Mẫu website kiến trúc, thiết kế nội thất & thi công không gian sống sang trọng.',
    description: 'Bố cục phong cách tối giản thanh lịch, trình diễn dự án nổi bật, bảng báo giá vật liệu và form tư vấn trực tuyến.',
    fullDescription: 'Thiết kế dành cho các công ty kiến trúc, studio thiết kế nội thất, showroom đồ gỗ trang trí. Tập trung làm nổi bật hình ảnh công trình thực tế, quy trình thi công và chứng thực năng lực doanh nghiệp.',
    priceVND: 800000,
    originalPriceVND: 1600000,
    rentalPriceMonthly: 39,
    rentalPriceAnnual: 32,
    purchasePrice: 320,
    previewImage: 'https://thwebshop.com/frontend/assets/img/template-2.webp',
    galleryImages: [
      'https://thwebshop.com/frontend/assets/img/template-2.webp',
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop'
    ],
    features: [
      'Showcase hồ sơ năng lực & Album dự án hoàn thành',
      'Bảng dự toán chi phí thi công nội thất sơ bộ',
      'Form đăng ký tư vấn & khảo sát mặt bằng tận nơi',
      'Tối ưu chuẩn SEO thương hiệu doanh nghiệp',
      'Tích hợp nút gọi Hotline và Chat Zalo nổi',
      'Bảo hành kỹ thuật & Hỗ trợ vận hành trọn đời'
    ],
    promoGifts: [
      'Tặng Tên miền quốc tế .com 1 năm',
      'Tặng Hosting SSD NVMe tốc độ cao 1 năm',
      'Cài đặt SSL Let\'s Encrypt bảo mật',
      'Hỗ trợ nhập 10 dự án mẫu ban đầu'
    ],
    includedPages: ['Trang chủ', 'Dự án tiêu biểu', 'Báo giá thi công', 'Hồ sơ năng lực', 'Tin tức & Xu hướng', 'Liên hệ tư vấn'],
    techStack: ['Next.js 15', 'Tailwind CSS', 'Framer Motion'],
    integrations: ['Zalo Official Account', 'Google Maps API', 'Hotline Click-to-call'],
    rating: 4.92,
    reviewsCount: 45,
    isFeatured: true,
    isPopular: false,
    deliveryRental: '24 Giờ',
    deliveryPurchase: 'Bàn giao ngay',
    accentColor: '#ffc27a',
    badgeText: 'Mẫu Mới',
    demoType: 'corporate'
  },
  {
    id: 'th-restaurant-premium',
    slug: 'restaurant-premium',
    name: 'Restaurant Premium',
    category: 'Restaurant',
    tagline: 'Mẫu website nhà hàng ẩm thực, quán nướng, cafe & đặt bàn trực tuyến.',
    description: 'Thực đơn điện tử sinh động, hình ảnh món ăn bắt mắt, tích hợp hệ thống đặt bàn chọn ngày giờ và số lượng khách.',
    fullDescription: 'Giải pháp số hóa hoàn hảo cho nhà hàng, quán ăn, chuỗi cafe cao cấp. Giúp thực khách dễ dàng tham khảo thực đơn, giá món, các chương trình ưu đãi và đặt bàn nhanh chóng chỉ với vài thao tác trên điện thoại.',
    priceVND: 1200000,
    originalPriceVND: 2400000,
    rentalPriceMonthly: 49,
    rentalPriceAnnual: 39,
    purchasePrice: 450,
    previewImage: 'https://thwebshop.com/frontend/assets/img/template-3.webp',
    galleryImages: [
      'https://thwebshop.com/frontend/assets/img/template-3.webp',
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop'
    ],
    features: [
      'Hệ thống Đặt bàn trực tuyến đồng bộ Zalo / Email',
      'Menu món ăn phân loại theo Combo, Món chính, Đồ uống',
      'Hiển thị chương trình ưu đãi & Giờ vàng khuyến mãi',
      'Tối ưu quét mã QR xem thực đơn tại bàn',
      'Tích hợp đánh giá thực khách & Google Reviews',
      'Bản đồ chỉ đường Google Maps chính xác'
    ],
    promoGifts: [
      'Tặng Tên miền quốc tế .com 1 năm',
      'Tặng Hosting SSD NVMe tốc độ cao 1 năm',
      'Miễn phí tạo mã QR Menu đặt tại bàn',
      'Bảo hành kỹ thuật trọn đời 24/7'
    ],
    includedPages: ['Trang chủ', 'Thực đơn món ăn', 'Không gian nhà hàng', 'Khuyến mãi đặc biệt', 'Đặt bàn online', 'Liên hệ & Chỉ đường'],
    techStack: ['Next.js 15', 'Tailwind CSS', 'Framer Motion', 'Telegram Bot Sync'],
    integrations: ['Telegram Notification', 'Zalo Chat', 'Google Maps API'],
    rating: 4.98,
    reviewsCount: 82,
    isFeatured: true,
    isPopular: true,
    deliveryRental: '24 Giờ',
    deliveryPurchase: 'Bàn giao ngay',
    accentColor: '#ffc27a',
    badgeText: 'Hot Deal',
    demoType: 'restaurant'
  },
  {
    id: 'th-real-estate-pro',
    slug: 'real-estate-pro',
    name: 'Real Estate Pro',
    category: 'Real Estate',
    tagline: 'Mẫu website bất động sản, dự án căn hộ, đất nền & môi giới nhà đất.',
    description: 'Trình bày thông tin dự án chi tiết, mặt bằng tầng, tiến độ thanh toán, tiện ích ngoại khu và form tải bảng giá.',
    fullDescription: 'Dành cho sàn giao dịch bất động sản, chủ đầu tư dự án và chuyên viên môi giới độc lập. Tối ưu tối đa tỷ lệ điền form nhận bảng giá, chính sách chiết khấu và đăng ký tham quan nhà mẫu.',
    priceVND: 1200000,
    originalPriceVND: 2200000,
    rentalPriceMonthly: 49,
    rentalPriceAnnual: 39,
    purchasePrice: 480,
    previewImage: 'https://thwebshop.com/frontend/assets/img/template-4.webp',
    galleryImages: [
      'https://thwebshop.com/frontend/assets/img/template-4.webp',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop'
    ],
    features: [
      'Form nhận bảng giá & tài liệu dự án tự động',
      'Trình chiếu mặt bằng căn hộ & tiến độ thi công',
      'Công cụ tính toán lãi suất vay mua nhà ngân hàng',
      'Tối ưu chuẩn SEO từ khóa tên dự án',
      'Nút gọi trực tiếp & Chat Zalo tư vấn 24/7'
    ],
    promoGifts: [
      'Tặng Tên miền quốc tế .com 1 năm',
      'Tặng Hosting SSD NVMe tốc độ cao 1 năm',
      'Hỗ trợ cấu hình form gửi dữ liệu về Google Sheets'
    ],
    includedPages: ['Trang chủ', 'Tổng quan dự án', 'Vị trí & Tiện ích', 'Mặt bằng căn hộ', 'Chính sách bán hàng', 'Đăng ký tư vấn'],
    techStack: ['Next.js 15', 'Tailwind CSS', 'Google Sheets API'],
    integrations: ['Google Sheets Lead Sync', 'Zalo OA', 'Hotline'],
    rating: 4.93,
    reviewsCount: 39,
    isFeatured: true,
    isPopular: false,
    deliveryRental: '24 Giờ',
    deliveryPurchase: 'Bàn giao ngay',
    accentColor: '#7cf0bd',
    demoType: 'realestate'
  },
  {
    id: 'th-travel-explorer',
    slug: 'travel-explorer',
    name: 'Travel Explorer',
    category: 'Hotel',
    tagline: 'Mẫu website du lịch, tour lữ hành, đặt phòng khách sạn & homestay.',
    description: 'Danh sách tour du lịch phong phú, lịch khởi hành, lịch trình chi tiết từng ngày và hệ thống đặt tour trực tuyến.',
    fullDescription: 'Được thiết kế cho các công ty du lịch lữ hành, đơn vị tổ chức tour du lịch trong nước và quốc tế, khu nghỉ dưỡng resort. Giúp du khách dễ dàng xem lịch trình, chi phí tour và gửi yêu cầu giữ chỗ tức thì.',
    priceVND: 1200000,
    originalPriceVND: 2500000,
    rentalPriceMonthly: 49,
    rentalPriceAnnual: 39,
    purchasePrice: 480,
    previewImage: 'https://thwebshop.com/frontend/assets/img/template-5.webp',
    galleryImages: [
      'https://thwebshop.com/frontend/assets/img/template-5.webp',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop'
    ],
    features: [
      'Đặt tour du lịch & Lựa chọn ngày khởi hành',
      'Lịch trình tour chi tiết từng ngày với ảnh minh họa',
      'Bảng giá tour trọn gói và chính sách trẻ em',
      'Bộ lọc tour theo địa điểm, thời gian, mức giá',
      'Gửi thông báo đặt chỗ ngay qua Zalo và Email'
    ],
    promoGifts: [
      'Tặng Tên miền quốc tế .com 1 năm',
      'Tặng Hosting SSD NVMe tốc độ cao 1 năm',
      'Miễn phí SSL và bảo hành kỹ thuật trọn đời'
    ],
    includedPages: ['Trang chủ', 'Tour trong nước', 'Tour quốc tế', 'Chi tiết tour', 'Cẩm nang du lịch', 'Đặt tour & Liên hệ'],
    techStack: ['Next.js 15', 'Tailwind CSS', 'Framer Motion'],
    integrations: ['Zalo Chat', 'Google Analytics', 'MoMo / QR'],
    rating: 4.96,
    reviewsCount: 51,
    isFeatured: true,
    isPopular: false,
    deliveryRental: '24 Giờ',
    deliveryPurchase: 'Bàn giao ngay',
    accentColor: '#7fd6ff',
    demoType: 'hotel'
  },
  {
    id: 'th-beauty-skincare',
    slug: 'beauty-skincare',
    name: 'Beauty & Skincare',
    category: 'Beauty',
    tagline: 'Mẫu website thẩm mỹ viện, spa dưỡng sinh, clinic & mỹ phẩm.',
    description: 'Tông màu trang nhã quý phái, bảng giá dịch vụ điều trị, hình ảnh trước sau và hệ thống đặt lịch hẹn tư vấn.',
    fullDescription: 'Đem lại cảm giác thư thái, tin cậy cho khách hàng của thẩm mỹ viện, spa, clinic da liễu và mỹ phẩm organic. Cho phép khách hàng chọn liệu trình, chọn chuyên viên và đặt lịch hẹn trực tiếp.',
    priceVND: 750000,
    originalPriceVND: 1500000,
    rentalPriceMonthly: 35,
    rentalPriceAnnual: 29,
    purchasePrice: 290,
    previewImage: 'https://thwebshop.com/frontend/assets/img/template-8.webp',
    galleryImages: [
      'https://thwebshop.com/frontend/assets/img/template-8.webp',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1200&auto=format&fit=crop'
    ],
    features: [
      'Hệ thống Đặt lịch hẹn làm đẹp trực tuyến',
      'Bảng giá dịch vụ & Liệu trình chuyên sâu',
      'Hình ảnh thực tế Khách hàng Trước & Sau',
      'Đội ngũ bác sĩ / Chuyên viên da liễu',
      'Form đăng ký nhận voucher khuyến mãi'
    ],
    promoGifts: [
      'Tặng Tên miền quốc tế .com 1 năm',
      'Tặng Hosting SSD NVMe tốc độ cao 1 năm',
      'Cài đặt chứng chỉ SSL miễn phí'
    ],
    includedPages: ['Trang chủ', 'Dịch vụ điều trị', 'Bảng giá liệu trình', 'Về viện thẩm mỹ', 'Đặt lịch hẹn', 'Liên hệ cơ sở'],
    techStack: ['Next.js 15', 'Tailwind CSS', 'TypeScript'],
    integrations: ['Zalo Official Account', 'Hotline'],
    rating: 4.97,
    reviewsCount: 64,
    isFeatured: true,
    isPopular: true,
    deliveryRental: '24 Giờ',
    deliveryPurchase: 'Bàn giao ngay',
    accentColor: '#ff8fd8',
    badgeText: 'Khuyên Dùng',
    demoType: 'beauty'
  },
  {
    id: 'th-education-academy',
    slug: 'education-academy',
    name: 'Education Academy',
    category: 'Education',
    tagline: 'Mẫu website trung tâm đào tạo, trường học, khóa học online & gia sư.',
    description: 'Giới thiệu lộ trình học tập, thông tin giảng viên, học phí và form đăng ký tuyển sinh nhận tư vấn miễn phí.',
    fullDescription: 'Dành cho các trung tâm ngoại ngữ, học viện đào tạo lập trình, kỹ năng mềm, trường quốc tế. Bố cục chuyên nghiệp làm nổi bật lộ trình học tập, chứng chỉ và thành tích của học viên.',
    priceVND: 800000,
    originalPriceVND: 1600000,
    rentalPriceMonthly: 39,
    rentalPriceAnnual: 32,
    purchasePrice: 320,
    previewImage: 'https://thwebshop.com/frontend/assets/img/template-6.webp',
    galleryImages: [
      'https://thwebshop.com/frontend/assets/img/template-6.webp',
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1200&auto=format&fit=crop'
    ],
    features: [
      'Lộ trình khóa học phân cấp theo trình độ',
      'Hồ sơ đội ngũ giảng viên & Cố vấn chuyên môn',
      'Form đăng ký học thử & Kiểm tra đầu vào',
      'Bảng học phí minh bạch kèm ưu đãi học bổng',
      'Thư viện tài liệu học tập tải miễn phí'
    ],
    promoGifts: [
      'Tặng Tên miền quốc tế .com 1 năm',
      'Tặng Hosting SSD NVMe tốc độ cao 1 năm',
      'Hỗ trợ tích hợp form tuyển sinh'
    ],
    includedPages: ['Trang chủ', 'Khóa học đào tạo', 'Lộ trình học tập', 'Đội ngũ giảng viên', 'Cảm nhận học viên', 'Đăng ký tư vấn'],
    techStack: ['Next.js 15', 'Tailwind CSS', 'Framer Motion'],
    integrations: ['Google Sheets', 'Zalo Chat', 'Facebook Pixel'],
    rating: 4.88,
    reviewsCount: 37,
    isFeatured: false,
    isPopular: false,
    deliveryRental: '24 Giờ',
    deliveryPurchase: 'Bàn giao ngay',
    accentColor: '#8d94ff',
    demoType: 'saas'
  },
  {
    id: 'th-tech-digital',
    slug: 'tech-digital',
    name: 'Tech Digital & Software',
    category: 'Landing Page',
    tagline: 'Mẫu website công ty công nghệ, giải pháp phần mềm, SaaS & Web App.',
    description: 'Giao diện công nghệ đột phá, giới thiệu tính năng giải pháp số, bảng giá gói dịch vụ và form yêu cầu bản demo dùng thử.',
    fullDescription: 'Dành cho các startup công nghệ, đơn vị cung cấp giải pháp chuyển đổi số, phần mềm quản lý POS, Web App. Phong cách thiết kế hiện đại, làm nổi bật lợi ích sản phẩm và kêu gọi dùng thử mạnh mẽ.',
    priceVND: 1200000,
    originalPriceVND: 2200000,
    rentalPriceMonthly: 49,
    rentalPriceAnnual: 39,
    purchasePrice: 450,
    previewImage: 'https://thwebshop.com/frontend/assets/img/template-7.webp',
    galleryImages: [
      'https://thwebshop.com/frontend/assets/img/template-7.webp',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop'
    ],
    features: [
      'Trình bày tính năng phần mềm theo dạng Tabs tương tác',
      'Bảng so sánh các gói giải pháp trực quan',
      'Form đăng ký dùng thử phần mềm miễn phí',
      'Tích hợp hiệu ứng công nghệ mượt mà',
      'Chuẩn SEO Google từ khóa giải pháp phần mềm'
    ],
    promoGifts: [
      'Tặng Tên miền quốc tế .com 1 năm',
      'Tặng Hosting SSD NVMe tốc độ cao 1 năm',
      'Cài đặt bảo mật SSL miễn phí trọn đời'
    ],
    includedPages: ['Trang chủ', 'Tính năng giải pháp', 'Bảng giá dịch vụ', 'Khách hàng tiêu biểu', 'Kiến thức công nghệ', 'Liên hệ demo'],
    techStack: ['Next.js 15', 'Tailwind CSS', 'TypeScript'],
    integrations: ['Zalo OA', 'Google Analytics 4', 'Hotline'],
    rating: 4.95,
    reviewsCount: 54,
    isFeatured: true,
    isPopular: true,
    deliveryRental: '24 Giờ',
    deliveryPurchase: 'Bàn giao ngay',
    accentColor: '#6f78ff',
    badgeText: 'Công Nghệ',
    demoType: 'saas'
  }
];

// ==========================================
// 2. 4 GÓI THIẾT KẾ TRỌN GÓI (TỪ THWEBSHOP PACKAGES)
// ==========================================
export const THWEBSHOP_PACKAGES: WebsitePackage[] = [
  {
    id: 'pkg-landing-page',
    name: 'Gói Landing Page Chuyển Đổi',
    tagline: 'Tối ưu 1 mục tiêu chuyển đổi rõ ràng, thu hút lead và thúc đẩy hành động.',
    priceVND: 1800000,
    originalPriceVND: 2500000,
    priceUSD: 79,
    deliveryTime: '2 - 3 Ngày làm việc',
    targetAudience: 'Phù hợp chạy quảng cáo Facebook/Google, bán sản phẩm đơn, sự kiện, dự án BĐS.',
    features: [
      'Thiết kế 1 trang Landing Page chuẩn chuyển đổi cao',
      'Giao diện tương thích 100% Desktop, Tablet & Mobile',
      'Tích hợp Form thu thập thông tin khách hàng tiềm năng',
      'Đồng bộ dữ liệu Form về Google Sheets / Email tự động',
      'Gắn mã theo dõi Facebook Pixel, TikTok Pixel, Google Ads',
      'Tích hợp nút gọi Hotline và Chat Zalo trực tiếp'
    ],
    bonusGifts: [
      'Tặng Tên miền quốc tế .com 1 năm trị giá 350.000 đ',
      'Tặng Hosting SSD Cloud tốc độ cao 1 năm',
      'Cài đặt chứng chỉ SSL bảo mật miễn phí trọn đời',
      'Bảo hành & Hỗ trợ kỹ thuật 24/7'
    ]
  },
  {
    id: 'pkg-corporate-seo',
    name: 'Gói Website Doanh Nghiệp Chuẩn SEO',
    tagline: 'Khẳng định uy tín thương hiệu, giới thiệu công ty và dịch vụ chuyên nghiệp.',
    priceVND: 3500000,
    originalPriceVND: 5000000,
    priceUSD: 149,
    badge: 'Được Chọn Nhiều Nhất',
    popular: true,
    deliveryTime: '4 - 6 Ngày làm việc',
    targetAudience: 'Dành cho công ty, doanh nghiệp vừa và nhỏ, văn phòng luật, phòng khám, dịch vụ.',
    features: [
      'Thiết kế 5 - 8 trang (Trang chủ, Giới thiệu, Dịch vụ, Dự án, Tin tức, Tuyển dụng, Liên hệ)',
      'Giao diện độc quyền thiết kế theo màu sắc nhận diện thương hiệu',
      'Tối ưu cấu trúc chuẩn SEO Google, tốc độ tải trang nhanh',
      'Hệ thống quản trị nội dung bài viết và hình ảnh cực kỳ dễ dùng',
      'Bản đồ chỉ đường Google Maps & Form liên hệ thông minh',
      'Hỗ trợ nhập liệu 10-15 bài viết / dịch vụ mẫu ban đầu'
    ],
    bonusGifts: [
      'Tặng Tên miền quốc tế .com 1 năm',
      'Tặng Hosting SSD NVMe tốc độ cao 1 năm',
      'Cài đặt chứng chỉ bảo mật SSL trọn đời',
      'Hướng dẫn quản trị 1-1 qua Video Call',
      'Bảo hành kỹ thuật trọn đời'
    ]
  },
  {
    id: 'pkg-ecommerce-shop',
    name: 'Gói Website Bán Hàng E-Commerce',
    tagline: 'Cửa hàng trực tuyến chuyên nghiệp, quản lý sản phẩm, giỏ hàng & thanh toán QR.',
    priceVND: 5500000,
    originalPriceVND: 7500000,
    priceUSD: 229,
    deliveryTime: '7 - 10 Ngày làm việc',
    targetAudience: 'Dành cho shop bán lẻ, thời trang, mỹ phẩm, đồ gia dụng, nông sản, thực phẩm.',
    features: [
      'Hệ thống quản lý sản phẩm không giới hạn (size, màu sắc, giá sale)',
      'Giỏ hàng thông minh, đặt hàng nhanh chóng không cần đăng ký tài khoản',
      'Tích hợp thanh toán quét mã VietQR tự động xác nhận đơn',
      'Thông báo đơn hàng mới tức thì qua Email và Telegram bot',
      'Quản lý tồn kho, trạng thái đơn hàng (Đang xử lý, Đang giao, Đã giao)',
      'Hỗ trợ tích hợp vận chuyển Giao Hàng Tiết Kiệm / Viettel Post'
    ],
    bonusGifts: [
      'Tặng Tên miền quốc tế .com 1 năm',
      'Tặng Hosting SSD NVMe chịu tải cao 1 năm',
      'Hỗ trợ đăng tải 20 sản phẩm đầu tiên',
      'Tặng bộ tài liệu hướng dẫn bán hàng online',
      'Bảo hành kỹ thuật trọn đời'
    ]
  },
  {
    id: 'pkg-custom-webapp',
    name: 'Gói Web App & Phần Mềm Quản Lý',
    tagline: 'Xây dựng theo đúng quy trình vận hành và nhu cầu đặc thù của doanh nghiệp.',
    priceVND: 8000000,
    priceUSD: 349,
    deliveryTime: 'Theo quy mô tính năng (15 - 30 Ngày)',
    targetAudience: 'Phần mềm quản lý bán hàng POS, quản lý phòng khám Thú Y, đặt phòng trực tuyến, chấm công.',
    features: [
      'Thiết kế và lập trình giải pháp phần mềm may đo theo yêu cầu',
      'Phân quyền tài khoản đa cấp độ (Admin, Quản lý, Thu ngân, Nhân viên)',
      'Hệ thống báo cáo doanh thu, tồn kho và công nợ trực quan',
      'Tích hợp in hóa đơn, xuất file Excel / PDF',
      'Bảo mật mã hóa dữ liệu cao cấp trên nền tảng Cloud',
      'Đào tạo và bàn giao quy trình vận hành cho đội ngũ nhân sự'
    ],
    bonusGifts: [
      'Miễn phí triển khai hạ tầng Server Cloud năm đầu tiên',
      'Hỗ trợ kỹ thuật 24/7 có mặt xử lý trong 30 phút',
      'Cam kết bảo hành bảo trì trọn đời hệ thống'
    ]
  }
];

// ==========================================
// 3. DỰ ÁN THỰC TẾ ĐÃ TRIỂN KHAI TỪ THWEBSHOP
// ==========================================
export const THWEBSHOP_PROJECTS: ShowcaseProject[] = [
  {
    id: 'prj-thu-y',
    title: 'Thiết Kế WebApp Quản Lý Phòng Khám Thú Y',
    category: 'Web App & Phần Mềm',
    client: 'Chuỗi Phòng Khám Thú Y PetCare',
    year: '2026',
    description: 'Giải pháp số hóa toàn diện hoạt động phòng khám thú y: quản lý hồ sơ bệnh án thú cưng, lịch tái khám, kho thuốc và doanh thu hàng ngày.',
    image: 'https://thwebshop.com/storage/uploads/projects/2026/10/original/thiet-ke-webapp-quan-ly-phong-kham-thu-y-giai-phap-so-hoa-hoat-dong-phong-kham-01m60xdam0mfjyyqkmpkqxv8m8.webp',
    tags: ['Web App', 'Quản lý phòng khám', 'Hồ sơ bệnh án', 'Cloud POS'],
    results: 'Giảm 70% thời gian tra cứu hồ sơ thú cưng, tự động gửi tin nhắn nhắc lịch tiêm chủng cho chủ nuôi.'
  },
  {
    id: 'prj-barkit',
    title: 'Dự Án BARKIT.VN – Website Bán Hàng E-Commerce',
    category: 'Website Bán Hàng E-Commerce',
    client: 'BARKIT Brand F&B & Pet Accessories',
    year: '2026',
    description: 'Xây dựng website thương mại điện tử chuyên nghiệp với tốc độ tải trang cực nhanh, giao diện thân thiện mobile và tích hợp thanh toán tự động.',
    image: 'https://thwebshop.com/storage/uploads/projects/2026/10/original/du-an-barkit-thiet-ke-website-thuong-mai-dien-tu-nganh-fb-01m60me2608fmdf5dbr5m39gg6.webp',
    tags: ['E-Commerce', 'Next.js 15', 'VietQR', 'Tối ưu chuyển đổi'],
    results: 'Tăng 140% lượng đơn hàng trực tuyến ngay trong tháng đầu ra mắt, tỷ lệ bỏ giỏ hàng giảm 45%.'
  },
  {
    id: 'prj-cine-home',
    title: 'Dự Án Cine Home – Đặt Phòng Rạp Phim Trực Tuyến',
    category: 'Hệ Thống Đặt Chỗ Trực Tuyến',
    client: 'Cine Home Mini Cinema & Lounge',
    year: '2026',
    description: 'Thiết kế website đặt phòng chiếu phim gia đình, homestay và sự kiện riêng tư với sơ đồ chọn phòng và khung giờ theo thời gian thực.',
    image: 'https://thwebshop.com/storage/uploads/projects/2026/10/original/du-an-cine-home-thiet-ke-website-dat-phong-truc-tuyen-01m60mxgs1dc6972781xxrjane.webp',
    tags: ['Booking Engine', 'Thời gian thực', 'Mobile First', 'Zalo Notify'],
    results: 'Tự động hóa 100% quy trình nhận lịch hẹn, khách hàng xem phòng trống và thanh toán cọc tức thì.'
  }
];

// ==========================================
// 4. CUSTOM PROJECTS & CUSTOMER DATA
// ==========================================
export const INITIAL_CUSTOM_PROJECTS: CustomProject[] = [
  {
    id: 'PRJ-8824',
    clientName: 'Nguyễn Minh Anh',
    clientEmail: 'minhanh.nguyen@vietbrand.vn',
    companyName: 'Công Ty Cổ Phần Thương Mại Minh Anh',
    industry: 'Thời trang & Bán lẻ',
    websiteType: 'Website Bán Hàng E-Commerce Chuẩn SEO',
    features: ['Thanh toán VietQR tự động', 'Quản lý kho hàng', 'Đồng bộ Zalo OA', 'Tối ưu tốc độ tải trang'],
    designStyle: 'Nectarline Dusk Violet Glassmorphism',
    budgetRange: '5.500.000 đ – 8.000.000 đ',
    timeline: '7 - 10 Ngày',
    referenceLinks: 'https://barkit.vn',
    notes: 'Cần website bán hàng giao diện sang trọng, thanh toán mã QR tự động.',
    status: 'In Progress',
    quotationAmount: 5500000,
    createdAt: '2026-10-18T10:30:00Z',
    updatedAt: '2026-11-04T14:20:00Z',
    assignedLead: 'Elena Vance (Principal Art Director)'
  },
  {
    id: 'PRJ-9012',
    clientName: 'Trần Quốc Bảo',
    clientEmail: 'baotran@cinehome.vn',
    companyName: 'Cine Home Cinema & Lounge',
    industry: 'Giải trí & Khách sạn',
    websiteType: 'Hệ Thống Đặt Phòng Trực Tuyến Thời Gian Thực',
    features: ['Sơ đồ phòng chiếu', 'Chọn khung giờ', 'Thanh toán cọc MoMo / VietQR', 'Thông báo SMS'],
    designStyle: 'Bold Minimalist Editorial',
    budgetRange: '8.000.000 đ – 15.000.000 đ',
    timeline: '2 - 3 Tuần',
    referenceLinks: 'https://cinehome.vn',
    notes: 'Muốn khách hàng có thể chọn phòng xem phim riêng theo giờ.',
    status: 'Quotation Sent',
    quotationAmount: 8500000,
    createdAt: '2026-11-02T09:15:00Z',
    updatedAt: '2026-11-06T11:00:00Z',
    assignedLead: 'Julian Wright (Creative Lead)'
  }
];

export const INITIAL_CUSTOMER_WEBSITES: CustomerWebsite[] = [
  {
    id: 'WEB-4021',
    templateId: 'th-fashion-store',
    name: 'Fashion Store Boutique',
    category: 'E-commerce',
    domain: 'fashionstore.thwebshop.vn',
    type: 'purchase',
    status: 'active',
    planName: 'Gói Website Bán Hàng',
    renewalDate: '2027-11-04',
    priceVND: 750000,
    sslActive: true,
    deploymentUrl: 'https://fashionstore.thwebshop.vn',
    thumbnail: 'https://thwebshop.com/frontend/assets/img/template-1.webp'
  },
  {
    id: 'WEB-5088',
    templateId: 'th-restaurant-premium',
    name: 'Restaurant Premium Dining',
    category: 'Restaurant',
    domain: 'nhahangpremium.vn',
    type: 'purchase',
    status: 'active',
    planName: 'Gói Nhà Hàng & Đặt Bàn',
    renewalDate: '2027-10-28',
    priceVND: 1200000,
    sslActive: true,
    deploymentUrl: 'https://nhahangpremium.vn',
    thumbnail: 'https://thwebshop.com/frontend/assets/img/template-3.webp'
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-7721',
    type: 'purchase',
    itemId: 'th-fashion-store',
    itemName: 'Mẫu Website Fashion Store (Bản quyền trọn gói)',
    amount: 35,
    amountVND: 750000,
    currency: 'VND',
    billingInterval: 'one_time',
    status: 'paid',
    date: '2026-11-04',
    customerEmail: 'minhanh.nguyen@vietbrand.vn',
    customerName: 'Nguyễn Minh Anh',
    invoiceNumber: 'INV-TH-2026-0891'
  },
  {
    id: 'ORD-6510',
    type: 'purchase',
    itemId: 'th-restaurant-premium',
    itemName: 'Mẫu Website Restaurant Premium (Bản quyền trọn gói)',
    amount: 49,
    amountVND: 1200000,
    currency: 'VND',
    billingInterval: 'one_time',
    status: 'paid',
    date: '2026-10-28',
    customerEmail: 'minhanh.nguyen@vietbrand.vn',
    customerName: 'Nguyễn Minh Anh',
    invoiceNumber: 'INV-TH-2026-0744'
  }
];

export const DEMO_USERS: Record<'customer' | 'admin', UserProfile> = {
  customer: {
    id: 'usr-customer-01',
    name: 'Nguyễn Minh Anh',
    email: 'minhanh.nguyen@vietbrand.vn',
    company: 'Công Ty CP Thương Mại Minh Anh',
    role: 'customer',
    avatarInitials: 'MA'
  },
  admin: {
    id: 'usr-admin-01',
    name: 'Elena Vance (THWEBSHOP Studio)',
    email: 'hotro@thwebshop.com',
    company: 'THWEBSHOP Studio®',
    role: 'admin',
    avatarInitials: 'EV'
  }
};
