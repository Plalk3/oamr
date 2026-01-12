import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit, Trash2, Upload } from 'lucide-react';
import { Button, Input, Modal, Select } from '../components/UI';
import { StorageService } from '../services/storage';
import { Product, ProductCategory } from '../types';
import { CATEGORY_LABELS, CURRENCY_SYMBOL } from '../constants';

export const Inventory = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form State
  const initialFormState: Product = {
    code: '',
    description: '',
    category: ProductCategory.GLASSES,
    purchasePrice: 0,
    sellingPrice: 0,
    stockStock: 0,
    stockDrawer: 0,
    stockStand: 0
  };
  const [formData, setFormData] = useState<Product>(initialFormState);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    setProducts(StorageService.getProducts());
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.description.toLowerCase().includes(search.toLowerCase()) || 
                          p.code.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = filterCategory === 'all' || p.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    StorageService.saveProduct(formData);
    loadProducts();
    setIsModalOpen(false);
    setFormData(initialFormState);
  };

  const handleEdit = (product: Product) => {
    setFormData(product);
    setIsEditing(true);
    setIsModalOpen(true);
  };

  const handleDelete = (code: string) => {
    if (confirm('هل أنت متأكد من حذف هذا المنتج؟')) {
      StorageService.deleteProduct(code);
      loadProducts();
    }
  };

  const openNewModal = () => {
    setFormData(initialFormState);
    setIsEditing(false);
    setIsModalOpen(true);
  };

  // Stats for tabs
  const getCategoryCount = (cat: string) => {
    if (cat === 'all') return products.length;
    return products.filter(p => p.category === cat).length;
  };

  return (
    <div className="space-y-6">
      {/* Filters and Actions Bar */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
         <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-6">
             {/* Filter Tabs */}
             <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
               {['all', ProductCategory.GLASSES, ProductCategory.LENSES].map((cat) => (
                 <button
                   key={cat}
                   onClick={() => setFilterCategory(cat)}
                   className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 whitespace-nowrap
                     ${filterCategory === cat 
                       ? 'bg-blue-600 text-white shadow-blue-200 shadow-md' 
                       : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}
                 >
                   {cat === 'all' ? 'الكل' : CATEGORY_LABELS[cat as ProductCategory]}
                   <span className={`px-1.5 py-0.5 rounded-md text-xs ${filterCategory === cat ? 'bg-white/20' : 'bg-slate-200'}`}>
                     {getCategoryCount(cat)}
                   </span>
                 </button>
               ))}
             </div>

             <div className="flex gap-2 w-full md:w-auto">
                <Button variant="secondary" className="gap-2">
                  <Upload className="w-4 h-4" />
                  استيراد CSV
                </Button>
                <Button onClick={openNewModal} className="gap-2">
                  <Plus className="w-4 h-4" />
                  إضافة منتج
                </Button>
             </div>
         </div>

         {/* Search */}
         <div className="relative">
            <Search className="absolute right-3 top-3 h-5 w-5 text-slate-400" />
            <input
              type="text"
              placeholder="بحث بالرمز أو الوصف..."
              className="w-full pr-10 pl-4 py-2.5 bg-slate-50 text-slate-900 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
         </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-sm">
            <thead className="bg-slate-50/50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 font-semibold text-slate-600">الرمز</th>
                <th className="px-6 py-4 font-semibold text-slate-600">الوصف</th>
                <th className="px-6 py-4 font-semibold text-slate-600">التصنيف</th>
                <th className="px-6 py-4 font-semibold text-slate-600 text-center">مخزن</th>
                <th className="px-6 py-4 font-semibold text-slate-600 text-center">درج</th>
                <th className="px-6 py-4 font-semibold text-slate-600 text-center">استاند</th>
                <th className="px-6 py-4 font-semibold text-slate-600 text-center">الإجمالي</th>
                <th className="px-6 py-4 font-semibold text-slate-600 text-left">سعر البيع</th>
                <th className="px-6 py-4 font-semibold text-slate-600 text-center">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredProducts.map(p => {
                const totalStock = p.stockStock + p.stockDrawer + p.stockStand;
                return (
                  <tr key={p.code} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-mono text-slate-500">{p.code}</td>
                    <td className="px-6 py-4 font-medium text-slate-900">{p.description}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                        {CATEGORY_LABELS[p.category]}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center text-slate-600">{p.stockStock}</td>
                    <td className="px-6 py-4 text-center text-slate-600">{p.stockDrawer}</td>
                    <td className="px-6 py-4 text-center text-slate-600">{p.stockStand}</td>
                    <td className="px-6 py-4 text-center font-bold text-slate-800">{totalStock}</td>
                    <td className="px-6 py-4 text-left font-bold text-slate-700">
                      {p.sellingPrice} {CURRENCY_SYMBOL}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-center gap-2">
                        <button onClick={() => handleEdit(p)} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors border border-slate-200">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(p.code)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-slate-200">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan={9} className="px-6 py-12 text-center text-slate-500 bg-slate-50/30">
                    <div className="flex flex-col items-center justify-center">
                       <Search className="w-12 h-12 text-slate-200 mb-2" />
                       <p>لا توجد منتجات تطابق بحثك</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={isEditing ? "تعديل المنتج" : "إضافة منتج جديد"}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input 
              label="رمز المنتج / SKU" 
              value={formData.code} 
              onChange={e => setFormData({...formData, code: e.target.value})}
              disabled={isEditing}
              required 
            />
            <Select 
              label="الفئة"
              value={formData.category}
              onChange={e => setFormData({...formData, category: e.target.value as ProductCategory})}
              options={Object.entries(CATEGORY_LABELS).map(([v, l]) => ({value: v, label: l}))}
            />
          </div>
          
          <Input 
            label="الوصف" 
            value={formData.description} 
            onChange={e => setFormData({...formData, description: e.target.value})}
            required 
          />

          <div className="grid grid-cols-2 gap-4">
            <Input 
              label={`سعر الشراء (${CURRENCY_SYMBOL})`}
              type="number"
              value={formData.purchasePrice} 
              onChange={e => setFormData({...formData, purchasePrice: Number(e.target.value)})}
              required 
            />
            <Input 
              label={`سعر البيع (${CURRENCY_SYMBOL})`}
              type="number"
              value={formData.sellingPrice} 
              onChange={e => setFormData({...formData, sellingPrice: Number(e.target.value)})}
              required 
            />
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <h4 className="text-sm font-medium text-slate-700 mb-3">توزيع المخزون</h4>
            <div className="grid grid-cols-3 gap-3">
               <Input 
                label="المستودع" 
                type="number"
                value={formData.stockStock} 
                onChange={e => setFormData({...formData, stockStock: Number(e.target.value)})}
              />
               <Input 
                label="الأدراج" 
                type="number"
                value={formData.stockDrawer} 
                onChange={e => setFormData({...formData, stockDrawer: Number(e.target.value)})}
              />
               <Input 
                label="المنصة" 
                type="number"
                value={formData.stockStand} 
                onChange={e => setFormData({...formData, stockStand: Number(e.target.value)})}
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)}>إلغاء</Button>
            <Button type="submit">{isEditing ? 'حفظ التغييرات' : 'إنشاء المنتج'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};