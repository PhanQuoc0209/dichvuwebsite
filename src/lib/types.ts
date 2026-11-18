export type WebsiteCategory =
  | 'All'
  | 'Business'
  | 'Restaurant'
  | 'E-commerce'
  | 'Beauty'
  | 'Hotel'
  | 'Portfolio'
  | 'Education'
  | 'Real Estate'
  | 'Landing Page'
  | 'Web App & Phần Mềm'
  | 'Thủ công & Quà tặng'
  | 'Công nghệ & Điện máy'
  | 'Nội thất & Gia dụng'
  | 'Đồ gia dụng - Sinh hoạt'
  | 'Thể thao & Dịch vụ'
  | 'Sức khỏe & Yến sào'
  | (string & {});

export interface WebsiteTemplate {
  id: string;
  slug: string;
  name: string;
  category: WebsiteCategory;
  tagline: string;
  description: string;
  fullDescription: string;
  priceVND: number;
  originalPriceVND?: number;
  rentalPriceMonthly: number;
  rentalPriceAnnual: number;
  purchasePrice: number;
  previewImage: string;
  galleryImages: string[];
  features: string[];
  promoGifts?: string[];
  includedPages: string[];
  techStack: string[];
  integrations: string[];
  rating: number;
  reviewsCount: number;
  isFeatured: boolean;
  isPopular: boolean;
  deliveryRental: string;
  deliveryPurchase: string;
  accentColor: string;
  badgeText?: string;
  demoUrl?: string;
  sku?: string;
  domainPreview?: string;
  discountPercent?: number;
  isNew?: boolean;
  isSale?: boolean;
  templateType?: 'Multi Page' | 'One Page' | 'Landing Page' | '3D Interactive';
  demoType: 'restaurant' | 'ecommerce' | 'corporate' | 'portfolio' | 'hotel' | 'beauty' | 'realestate' | 'saas' | 'maison-vell' | 'offcut' | 'offcut-atelier' | 'virtual-fit' | 'spin-product' | 'try-the-look' | 'novu-london';
}

export interface WebsitePackage {
  id: string;
  name: string;
  tagline: string;
  priceVND: number;
  originalPriceVND?: number;
  priceUSD: number;
  badge?: string;
  deliveryTime: string;
  targetAudience: string;
  features: string[];
  bonusGifts: string[];
  popular?: boolean;
}

export interface ShowcaseProject {
  id: string;
  title: string;
  category: string;
  client: string;
  year: string;
  description: string;
  image: string;
  liveUrl?: string;
  tags: string[];
  results: string;
}

export type ProjectStatus =
  | 'Submitted'
  | 'Reviewing'
  | 'Quotation Sent'
  | 'Confirmed'
  | 'In Progress'
  | 'Review'
  | 'Completed';

export interface CustomProject {
  id: string;
  clientName: string;
  clientEmail: string;
  companyName: string;
  industry: string;
  websiteType: string;
  features: string[];
  designStyle: string;
  budgetRange: string;
  timeline: string;
  referenceLinks: string;
  notes: string;
  status: ProjectStatus;
  quotationAmount?: number;
  createdAt: string;
  updatedAt: string;
  assignedLead?: string;
}

export interface CustomerWebsite {
  id: string;
  templateId: string;
  name: string;
  category: string;
  domain: string;
  type: 'rental' | 'purchase';
  status: 'active' | 'deploying' | 'pending_dns' | 'renewing';
  planName?: string;
  billingCycle?: 'monthly' | 'annually';
  renewalDate?: string;
  monthlyCost?: number;
  priceVND?: number;
  sslActive: boolean;
  deploymentUrl: string;
  thumbnail: string;
}

export interface Order {
  id: string;
  type: 'rental' | 'purchase' | 'custom_project' | 'package_order';
  itemId: string;
  itemName: string;
  amount: number;
  amountVND?: number;
  currency?: 'VND' | 'USD';
  billingInterval: 'monthly' | 'annually' | 'one_time';
  status: 'paid' | 'processing' | 'pending';
  date: string;
  customerEmail: string;
  customerName: string;
  invoiceNumber: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  company: string;
  role: 'customer' | 'admin';
  avatarInitials: string;
}
