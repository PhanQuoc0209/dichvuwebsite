'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { WebsiteTemplate, CustomProject, CustomerWebsite, Order, UserProfile, ProjectStatus } from '@/lib/types';
import { INITIAL_TEMPLATES, INITIAL_CUSTOM_PROJECTS, INITIAL_CUSTOMER_WEBSITES, INITIAL_ORDERS, DEMO_USERS } from '@/lib/data';

interface CheckoutIntent {
  template: WebsiteTemplate;
  type: 'rental' | 'purchase';
  billingInterval: 'monthly' | 'annually' | 'one_time';
  price: number;
  priceVND: number;
}

interface AppContextType {
  currentUser: UserProfile;
  switchRole: (role: 'customer' | 'admin') => void;
  currency: 'VND' | 'USD';
  toggleCurrency: () => void;
  setCurrency: (c: 'VND' | 'USD') => void;
  formatPrice: (vnd: number, usd?: number) => string;
  
  templates: WebsiteTemplate[];
  addTemplate: (template: WebsiteTemplate) => void;
  updateTemplate: (id: string, updates: Partial<WebsiteTemplate>) => void;
  customProjects: CustomProject[];
  submitProjectRequest: (request: Omit<CustomProject, 'id' | 'createdAt' | 'updatedAt' | 'status'>) => string;
  updateProjectStatus: (id: string, status: ProjectStatus, quote?: number) => void;
  customerWebsites: CustomerWebsite[];
  addNewWebsiteDeployment: (website: Omit<CustomerWebsite, 'id'>) => void;
  orders: Order[];
  createOrder: (order: Omit<Order, 'id' | 'date' | 'invoiceNumber'>) => string;
  
  // Interactive Live Demo Modal
  activePreviewTemplate: WebsiteTemplate | null;
  openLiveDemo: (template: WebsiteTemplate) => void;
  closeLiveDemo: () => void;
  
  // Checkout Modal
  checkoutIntent: CheckoutIntent | null;
  openCheckout: (template: WebsiteTemplate, type: 'rental' | 'purchase', interval?: 'monthly' | 'annually') => void;
  closeCheckout: () => void;
  
  // Consultation Modal (From THWEBSHOP: Nhận tư vấn miễn phí)
  consultationModalOpen: boolean;
  selectedConsultationTemplate: WebsiteTemplate | null;
  openConsultation: (template?: WebsiteTemplate | unknown) => void;
  closeConsultation: () => void;

  // Theme mode (Dark obsidian mrweb / Light clean white)
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  setTheme: (t: 'dark' | 'light') => void;

  // Koi creature canvas toggle
  showKoi: boolean;
  toggleKoi: () => void;

  // Toast notifications
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<UserProfile>(DEMO_USERS.customer);
  const [currency, setCurrency] = useState<'VND' | 'USD'>('VND');
  const [templates, setTemplates] = useState<WebsiteTemplate[]>(INITIAL_TEMPLATES);
  const [customProjects, setCustomProjects] = useState<CustomProject[]>(INITIAL_CUSTOM_PROJECTS);
  const [customerWebsites, setCustomerWebsites] = useState<CustomerWebsite[]>(INITIAL_CUSTOMER_WEBSITES);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  
  const [activePreviewTemplate, setActivePreviewTemplate] = useState<WebsiteTemplate | null>(null);
  const [checkoutIntent, setCheckoutIntent] = useState<CheckoutIntent | null>(null);
  const [consultationModalOpen, setConsultationModalOpen] = useState(false);
  const [selectedConsultationTemplate, setSelectedConsultationTemplate] = useState<WebsiteTemplate | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [showKoi, setShowKoi] = useState<boolean>(true);

  // Load from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const savedKoi = localStorage.getItem('pvq_show_koi');
        if (savedKoi !== null) {
          setShowKoi(savedKoi === 'true');
        }

        const savedTheme = localStorage.getItem('pvq_theme') as 'dark' | 'light' | null;
        if (savedTheme === 'light' || savedTheme === 'dark') {
          setTheme(savedTheme);
          if (savedTheme === 'light') {
            document.documentElement.classList.add('light');
            document.documentElement.classList.remove('dark');
          } else {
            document.documentElement.classList.add('dark');
            document.documentElement.classList.remove('light');
          }
        } else {
          document.documentElement.classList.add('dark');
          document.documentElement.classList.remove('light');
        }

        const savedProjects = localStorage.getItem('nectarline_projects');
        if (savedProjects) setCustomProjects(JSON.parse(savedProjects));
        
        const savedWebsites = localStorage.getItem('nectarline_websites');
        if (savedWebsites) setCustomerWebsites(JSON.parse(savedWebsites));
        
        const savedOrders = localStorage.getItem('nectarline_orders');
        if (savedOrders) setOrders(JSON.parse(savedOrders));

        const savedRole = localStorage.getItem('nectarline_role');
        if (savedRole === 'admin' || savedRole === 'customer') {
          setCurrentUser(DEMO_USERS[savedRole]);
        }

        const savedCurrency = localStorage.getItem('nectarline_currency');
        if (savedCurrency === 'VND' || savedCurrency === 'USD') {
          setCurrency(savedCurrency);
        }
      } catch (err) {
        console.error('Failed to load local storage state', err);
      }
    }
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const toggleCurrency = () => {
    const next = currency === 'VND' ? 'USD' : 'VND';
    setCurrency(next);
    if (typeof window !== 'undefined') {
      localStorage.setItem('nectarline_currency', next);
    }
    showToast(`Đã chuyển đổi tiền tệ sang ${next}`);
  };

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      if (typeof window !== 'undefined') {
        try {
          localStorage.setItem('pvq_theme', next);
          if (next === 'light') {
            document.documentElement.classList.add('light');
            document.documentElement.classList.remove('dark');
          } else {
            document.documentElement.classList.add('dark');
            document.documentElement.classList.remove('light');
          }
        } catch (err) {
          console.error(err);
        }
      }
      showToast(`Đã chuyển sang chế độ ${next === 'light' ? 'Sáng (Nền Trắng)' : 'Tối (Nền Đen)'}`);
      return next;
    });
  };

  const toggleKoi = () => {
    setShowKoi((prev) => {
      const next = !prev;
      if (typeof window !== 'undefined') {
        try {
          localStorage.setItem('pvq_show_koi', String(next));
        } catch (err) {
          console.error(err);
        }
      }
      showToast(`Đã ${next ? 'bật' : 'tắt'} hiệu ứng sinh vật nước`);
      return next;
    });
  };

  const formatPrice = (vnd: number, usd?: number): string => {
    if (currency === 'VND') {
      return `${vnd.toLocaleString('vi-VN')} đ`;
    }
    const val = usd !== undefined ? usd : Math.round(vnd / 25400);
    return `$${val}`;
  };

  const switchRole = (role: 'customer' | 'admin') => {
    setCurrentUser(DEMO_USERS[role]);
    if (typeof window !== 'undefined') {
      localStorage.setItem('nectarline_role', role);
    }
    showToast(`Đã chuyển đổi tài khoản sang ${role.toUpperCase()}: ${DEMO_USERS[role].name}`);
  };

  const addTemplate = (template: WebsiteTemplate) => {
    const updated = [template, ...templates];
    setTemplates(updated);
    showToast(`Mẫu website "${template.name}" đã được thêm vào kho giao diện.`);
  };

  const updateTemplate = (id: string, updates: Partial<WebsiteTemplate>) => {
    setTemplates(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
    showToast(`Cập nhật mẫu giao diện thành công.`);
  };

  const submitProjectRequest = (request: Omit<CustomProject, 'id' | 'createdAt' | 'updatedAt' | 'status'>): string => {
    const newId = `PRJ-${Math.floor(1000 + Math.random() * 9000)}`;
    const newProject: CustomProject = {
      ...request,
      id: newId,
      status: 'Submitted',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    const updated = [newProject, ...customProjects];
    setCustomProjects(updated);
    if (typeof window !== 'undefined') {
      localStorage.setItem('nectarline_projects', JSON.stringify(updated));
    }
    showToast(`Dự án #${newId} đã được gửi thành công! Đội ngũ kỹ thuật đang phân tích và chuẩn bị báo giá.`);
    return newId;
  };

  const updateProjectStatus = (id: string, status: ProjectStatus, quote?: number) => {
    const updated = customProjects.map(p => {
      if (p.id === id) {
        return {
          ...p,
          status,
          ...(quote !== undefined ? { quotationAmount: quote } : {}),
          updatedAt: new Date().toISOString()
        };
      }
      return p;
    });
    setCustomProjects(updated);
    if (typeof window !== 'undefined') {
      localStorage.setItem('nectarline_projects', JSON.stringify(updated));
    }
    showToast(`Dự án #${id} cập nhật trạng thái: ${status}`);
  };

  const addNewWebsiteDeployment = (website: Omit<CustomerWebsite, 'id'>) => {
    const newId = `WEB-${Math.floor(1000 + Math.random() * 9000)}`;
    const newWeb: CustomerWebsite = {
      ...website,
      id: newId
    };
    const updated = [newWeb, ...customerWebsites];
    setCustomerWebsites(updated);
    if (typeof window !== 'undefined') {
      localStorage.setItem('nectarline_websites', JSON.stringify(updated));
    }
  };

  const createOrder = (orderData: Omit<Order, 'id' | 'date' | 'invoiceNumber'>): string => {
    const orderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    const invoiceNum = `INV-TH-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: Order = {
      ...orderData,
      id: orderId,
      date: new Date().toISOString().split('T')[0],
      invoiceNumber: invoiceNum
    };
    const updated = [newOrder, ...orders];
    setOrders(updated);
    if (typeof window !== 'undefined') {
      localStorage.setItem('nectarline_orders', JSON.stringify(updated));
    }
    showToast(`Đơn hàng #${orderId} đã được xác nhận thành công!`);
    return orderId;
  };

  const openLiveDemo = (template: WebsiteTemplate) => {
    setActivePreviewTemplate(template);
  };

  const closeLiveDemo = () => {
    setActivePreviewTemplate(null);
  };

  const openCheckout = (template: WebsiteTemplate, type: 'rental' | 'purchase', interval: 'monthly' | 'annually' = 'monthly') => {
    const priceUSD = type === 'rental' 
      ? (interval === 'annually' ? template.rentalPriceAnnual * 12 : template.rentalPriceMonthly)
      : template.purchasePrice;

    const priceVND = type === 'rental'
      ? Math.round(template.priceVND * (interval === 'annually' ? 0.8 * 12 : 1))
      : template.priceVND;

    setCheckoutIntent({
      template,
      type,
      billingInterval: type === 'rental' ? interval : 'one_time',
      price: priceUSD,
      priceVND: priceVND
    });
  };

  const closeCheckout = () => {
    setCheckoutIntent(null);
  };

  const openConsultation = (template?: WebsiteTemplate | unknown) => {
    if (template && typeof template === 'object' && 'id' in (template as any)) {
      setSelectedConsultationTemplate(template as WebsiteTemplate);
    } else if (!selectedConsultationTemplate && templates.length > 0) {
      setSelectedConsultationTemplate(templates[0]);
    }
    setConsultationModalOpen(true);
  };
  const closeConsultation = () => setConsultationModalOpen(false);

  return (
    <AppContext.Provider
      value={{
        currentUser,
        switchRole,
        currency,
        toggleCurrency,
        setCurrency: (c: 'VND' | 'USD') => {
          setCurrency(c);
          if (typeof window !== 'undefined') localStorage.setItem('nectarline_currency', c);
        },
        formatPrice,
        templates,
        addTemplate,
        updateTemplate,
        customProjects,
        submitProjectRequest,
        updateProjectStatus,
        customerWebsites,
        addNewWebsiteDeployment,
        orders,
        createOrder,
        activePreviewTemplate,
        openLiveDemo,
        closeLiveDemo,
        checkoutIntent,
        openCheckout,
        closeCheckout,
        consultationModalOpen,
        selectedConsultationTemplate,
        openConsultation,
        closeConsultation,
        toastMessage,
        showToast,
        theme,
        toggleTheme,
        showKoi,
        toggleKoi,
        setTheme: (t: 'dark' | 'light') => {
          setTheme(t);
          if (typeof window !== 'undefined') {
            try {
              localStorage.setItem('pvq_theme', t);
              if (t === 'light') {
                document.documentElement.classList.add('light');
                document.documentElement.classList.remove('dark');
              } else {
                document.documentElement.classList.add('dark');
                document.documentElement.classList.remove('light');
              }
            } catch (err) {
              console.error(err);
            }
          }
        }
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
