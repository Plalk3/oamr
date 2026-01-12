import { ProductCategory } from './types';

export const APP_NAME = "مدير البصريات";
export const CURRENCY_SYMBOL = "ج.م";

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  [ProductCategory.GLASSES]: "إطارات / نظارات",
  [ProductCategory.LENSES]: "عدسات طبية",
  [ProductCategory.ACCESSORY]: "إكسسوارات",
  [ProductCategory.CONTACT_LENS]: "عدسات لاصقة"
};

export const DEFAULT_LENS_PRESCRIPTION = {
  sph: '',
  cyl: '',
  axis: '',
  add: ''
};

export const PAYMENT_METHODS = [
  { value: 'cash', label: 'نقدي' },
  { value: 'card', label: 'بطاقة ائتمان/بنكية' },
  { value: 'transfer', label: 'تحويل بنكي' }
];

export const MOCK_PRODUCTS = [
  // --- النظارات (Inventory Glasses) ---
  { code: "1", description: "نظارة عميل", category: ProductCategory.GLASSES, purchasePrice: 0, sellingPrice: 0, stockStock: 0, stockDrawer: 0, stockStand: 0 },
  { code: "2", description: "نظارة شمسية رجالي", category: ProductCategory.GLASSES, purchasePrice: 0, sellingPrice: 500, stockStock: 0, stockDrawer: 0, stockStand: 0 },
  { code: "3", description: "نظارة شمسية نسائي", category: ProductCategory.GLASSES, purchasePrice: 0, sellingPrice: 500, stockStock: 0, stockDrawer: 0, stockStand: 0 },
  { code: "4", description: "نظارة أطفال عالي", category: ProductCategory.GLASSES, purchasePrice: 0, sellingPrice: 250, stockStock: 0, stockDrawer: 0, stockStand: 0 },
  { code: "5", description: "نظارة أطفال متوسط", category: ProductCategory.GLASSES, purchasePrice: 0, sellingPrice: 150, stockStock: 0, stockDrawer: 0, stockStand: 0 },
  { code: "6", description: "فاشون عالي", category: ProductCategory.GLASSES, purchasePrice: 0, sellingPrice: 350, stockStock: 0, stockDrawer: 0, stockStand: 0 },
  { code: "7", description: "باغ", category: ProductCategory.GLASSES, purchasePrice: 0, sellingPrice: 350, stockStock: 0, stockDrawer: 0, stockStand: 0 },
  { code: "8", description: "ماسكات كوبي", category: ProductCategory.GLASSES, purchasePrice: 0, sellingPrice: 350, stockStock: 0, stockDrawer: 0, stockStand: 0 },
  { code: "9", description: "كلاسيك", category: ProductCategory.GLASSES, purchasePrice: 0, sellingPrice: 250, stockStock: 0, stockDrawer: 0, stockStand: 0 },
  { code: "10", description: "تركي", category: ProductCategory.GLASSES, purchasePrice: 0, sellingPrice: 450, stockStock: 0, stockDrawer: 0, stockStand: 0 },
  { code: "11", description: "طبي غيارات شمس", category: ProductCategory.GLASSES, purchasePrice: 0, sellingPrice: 500, stockStock: 0, stockDrawer: 0, stockStand: 0 },
  { code: "12", description: "كوري معدن", category: ProductCategory.GLASSES, purchasePrice: 0, sellingPrice: 400, stockStock: 0, stockDrawer: 0, stockStand: 0 },
  { code: "13", description: "عرض", category: ProductCategory.GLASSES, purchasePrice: 0, sellingPrice: 150, stockStock: 0, stockDrawer: 0, stockStand: 0 },
  { code: "14", description: "فريمليس", category: ProductCategory.GLASSES, purchasePrice: 0, sellingPrice: 200, stockStock: 0, stockDrawer: 0, stockStand: 0 },
  { code: "15", description: "نظارة قراءة", category: ProductCategory.GLASSES, purchasePrice: 0, sellingPrice: 250, stockStock: 0, stockDrawer: 0, stockStand: 0 },
  { code: "16", description: "نظارة قراءة جاهزة", category: ProductCategory.GLASSES, purchasePrice: 0, sellingPrice: 150, stockStock: 0, stockDrawer: 0, stockStand: 0 },
  
  // --- العدسات (Lenses) ---
  { code: "L1", description: "عدسة ١", category: ProductCategory.LENSES, purchasePrice: 0, sellingPrice: 200, stockStock: 0, stockDrawer: 0, stockStand: 0 },
  { code: "L2", description: "عدسة ٢", category: ProductCategory.LENSES, purchasePrice: 0, sellingPrice: 200, stockStock: 0, stockDrawer: 0, stockStand: 0 },
  { code: "L3", description: "عدسة ٣", category: ProductCategory.LENSES, purchasePrice: 0, sellingPrice: 200, stockStock: 0, stockDrawer: 0, stockStand: 0 },
  { code: "L4", description: "عدسة ٤", category: ProductCategory.LENSES, purchasePrice: 0, sellingPrice: 200, stockStock: 0, stockDrawer: 0, stockStand: 0 },
  { code: "L5", description: "عدسة ٥", category: ProductCategory.LENSES, purchasePrice: 0, sellingPrice: 200, stockStock: 0, stockDrawer: 0, stockStand: 0 }
];

export const MOCK_CUSTOMERS = [
  { id: "1", name: "أحمد محمد", phone: "01001234567" },
  { id: "2", name: "سارة علي", phone: "01123456789" }
];