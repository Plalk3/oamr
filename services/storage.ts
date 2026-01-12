import { User, Product, Sale, Customer, Expense, DashboardStats, Purchase } from '../types';
import { MOCK_PRODUCTS, MOCK_CUSTOMERS } from '../constants';

const KEYS = {
  USERS: 'optics_users',
  PRODUCTS: 'optics_products',
  SALES: 'optics_sales',
  CUSTOMERS: 'optics_customers',
  EXPENSES: 'optics_expenses',
  PURCHASES: 'optics_purchases',
  SESSION: 'optics_session'
};

export class StorageService {
  static getCurrentUser(): User | null {
    const json = localStorage.getItem(KEYS.SESSION);
    return json ? JSON.parse(json) : null;
  }

  static setCurrentUser(user: User): void {
    localStorage.setItem(KEYS.SESSION, JSON.stringify(user));
  }

  static logout(): void {
    localStorage.removeItem(KEYS.SESSION);
  }

  static login(userCode: string, pass: string): User | null {
    const users: User[] = this.get(KEYS.USERS) || [];
    const found = users.find(u => u.userCode === userCode && u.password === pass);
    if (found) {
      const { password, ...safeUser } = found;
      return safeUser as User;
    }
    return null;
  }

  private static get<T>(key: string): T[] {
    const json = localStorage.getItem(key);
    return json ? JSON.parse(json) : [];
  }

  private static set<T>(key: string, data: T[]): void {
    localStorage.setItem(key, JSON.stringify(data));
  }

  static getProducts(): Product[] {
    return this.get<Product>(KEYS.PRODUCTS);
  }

  static saveProduct(product: Product): void {
    const products = this.getProducts();
    const index = products.findIndex(p => p.code === product.code);
    if (index >= 0) { products[index] = product; } else { products.push(product); }
    this.set(KEYS.PRODUCTS, products);
  }

  static deleteProduct(code: string): void {
    const products = this.getProducts().filter(p => p.code !== code);
    this.set(KEYS.PRODUCTS, products);
  }

  static getSales(): Sale[] {
    return this.get<Sale>(KEYS.SALES).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  static addSale(sale: Sale): void {
    const sales = this.getSales();
    sales.unshift(sale); 
    this.set(KEYS.SALES, sales);
    this.updateStockForSale(sale, 'deduct');
  }

  static deleteSale(id: string): void {
    const sales = this.getSales();
    const sale = sales.find(s => s.id === id);
    if (sale) {
      this.updateStockForSale(sale, 'add');
      this.set(KEYS.SALES, sales.filter(s => s.id !== id));
    }
  }

  static updateSale(updatedSale: Sale): void {
    const sales = this.getSales();
    const oldSale = sales.find(s => s.id === updatedSale.id);
    if (oldSale) {
      this.updateStockForSale(oldSale, 'add');
      const index = sales.findIndex(s => s.id === updatedSale.id);
      sales[index] = updatedSale;
      this.set(KEYS.SALES, sales);
      this.updateStockForSale(updatedSale, 'deduct');
    }
  }

  // تحديث الدفع فقط دون المساس بالمخزون
  static updateSalePayment(saleId: string, paidAmount: number): void {
    const sales = this.getSales();
    const index = sales.findIndex(s => s.id === saleId);
    if (index >= 0) {
      const sale = sales[index];
      sale.paidAmount = paidAmount;
      sale.remainingAmount = Math.max(0, sale.totalAmount - paidAmount);
      sales[index] = sale;
      this.set(KEYS.SALES, sales);
    }
  }

  private static updateStockForSale(sale: Sale, mode: 'add' | 'deduct'): void {
    const products = this.getProducts();
    sale.items.forEach(item => {
      const prodIndex = products.findIndex(p => p.code === item.productCode);
      if (prodIndex >= 0) {
        const factor = mode === 'add' ? 1 : -1;
        if (mode === 'add') {
          products[prodIndex].stockStock += item.quantity;
        } else {
          let rem = item.quantity;
          if (products[prodIndex].stockStock >= rem) { products[prodIndex].stockStock -= rem; rem = 0; }
          else { rem -= products[prodIndex].stockStock; products[prodIndex].stockStock = 0; 
            if (products[prodIndex].stockDrawer >= rem) { products[prodIndex].stockDrawer -= rem; rem = 0; }
            else { rem -= products[prodIndex].stockDrawer; products[prodIndex].stockDrawer = 0; products[prodIndex].stockStand = Math.max(0, products[prodIndex].stockStand - rem); }
          }
        }
      }
    });
    this.set(KEYS.PRODUCTS, products);
  }

  static getPurchases(): Purchase[] {
    return this.get<Purchase>(KEYS.PURCHASES).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  static addPurchase(purchase: Purchase): void {
    const purchases = this.getPurchases();
    purchases.unshift(purchase);
    this.set(KEYS.PURCHASES, purchases);
    this.updateStockForPurchase(purchase, 'add');
  }

  static updatePurchase(updatedPurchase: Purchase): void {
    const purchases = this.getPurchases();
    const oldP = purchases.find(p => p.id === updatedPurchase.id);
    if (oldP) {
      this.updateStockForPurchase(oldP, 'deduct');
      const index = purchases.findIndex(p => p.id === updatedPurchase.id);
      purchases[index] = updatedPurchase;
      this.set(KEYS.PURCHASES, purchases);
      this.updateStockForPurchase(updatedPurchase, 'add');
    }
  }

  static deletePurchase(id: string): void {
    const purchases = this.getPurchases();
    const p = purchases.find(x => x.id === id);
    if (p) {
      this.updateStockForPurchase(p, 'deduct');
      this.set(KEYS.PURCHASES, purchases.filter(x => x.id !== id));
    }
  }

  private static updateStockForPurchase(purchase: Purchase, mode: 'add' | 'deduct'): void {
    const products = this.getProducts();
    purchase.items.forEach(item => {
      const idx = products.findIndex(p => p.code === item.productCode);
      if (idx >= 0) {
        if (mode === 'add') {
          products[idx].stockStock += item.quantity;
          products[idx].purchasePrice = item.purchasePrice;
        } else {
          products[idx].stockStock = Math.max(0, products[idx].stockStock - item.quantity);
        }
      }
    });
    this.set(KEYS.PRODUCTS, products);
  }

  static getExpenses(): Expense[] { return this.get<Expense>(KEYS.EXPENSES).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()); }
  static addExpense(expense: Expense): void { const expenses = this.getExpenses(); expenses.unshift(expense); this.set(KEYS.EXPENSES, expenses); }
  static updateExpense(updated: Expense): void {
    const expenses = this.getExpenses();
    const idx = expenses.findIndex(e => e.id === updated.id);
    if (idx >= 0) { expenses[idx] = updated; this.set(KEYS.EXPENSES, expenses); }
  }
  static deleteExpense(id: string): void { this.set(KEYS.EXPENSES, this.getExpenses().filter(e => e.id !== id)); }

  static getCustomers(): Customer[] { return this.get<Customer>(KEYS.CUSTOMERS); }
  static saveCustomer(customer: Customer): void {
    const customers = this.getCustomers();
    // Use phone as a semi-unique identifier if ID is temporary
    const index = customers.findIndex(c => c.phone === customer.phone);
    if (index >= 0) { customers[index] = { ...customers[index], ...customer }; } else { customers.push(customer); }
    this.set(KEYS.CUSTOMERS, customers);
  }
  static deleteCustomer(id: string): void { this.set(KEYS.CUSTOMERS, this.getCustomers().filter(c => c.id !== id)); }

  static getStats(): DashboardStats {
    const sales = this.getSales();
    const expenses = this.getExpenses();
    const purchases = this.getPurchases();
    const products = this.getProducts();
    const totalSales = sales.reduce((sum, s) => sum + s.totalAmount, 0);
    const opExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
    const purchaseExpenses = purchases.reduce((sum, p) => sum + p.totalAmount, 0);
    const totalExpenses = opExpenses + purchaseExpenses;
    const netProfit = totalSales - totalExpenses; 
    const lowStockCount = products.filter(p => (p.stockDrawer + p.stockStock + p.stockStand) < 5).length;
    return { totalSales, totalExpenses, netProfit, totalOrders: sales.length, lowStockCount };
  }

  static seedDatabase(): void {
    if (!localStorage.getItem(KEYS.USERS)) {
      this.set(KEYS.USERS, [{ id: '1', userCode: 'admin', password: '123', name: 'Administrator', role: 'admin' }]);
    }
    if (!localStorage.getItem(KEYS.PRODUCTS)) { this.set(KEYS.PRODUCTS, MOCK_PRODUCTS); }
    if (!localStorage.getItem(KEYS.CUSTOMERS)) { this.set(KEYS.CUSTOMERS, MOCK_CUSTOMERS); }
  }

  static getSalesByCustomer(phone: string): Sale[] {
    return this.getSales().filter(s => s.customerPhone === phone);
  }
}