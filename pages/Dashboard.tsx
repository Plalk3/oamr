import React, { useEffect, useState } from 'react';
import { 
  TrendingUp, 
  CreditCard, 
  ShoppingCart, 
  DollarSign
} from 'lucide-react';
import { StorageService } from '../services/storage';
import { DashboardStats } from '../types';

const DashboardCard = ({ title, value, icon: Icon, bgClass, iconBgClass }: any) => (
  <div className={`rounded-xl p-6 text-white shadow-lg ${bgClass} relative overflow-hidden`}>
    <div className="relative z-10">
      <div className="flex justify-between items-start mb-4">
        <h3 className="font-bold text-white text-sm uppercase tracking-wider">{title}</h3>
        <div className={`p-2 rounded-lg ${iconBgClass}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
      <div className="flex items-baseline gap-1">
         <span className="text-3xl font-black text-white">{value}</span>
      </div>
    </div>
    <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-white opacity-10 rounded-full"></div>
    <div className="absolute top-0 right-0 w-20 h-20 bg-white opacity-5 rounded-full transform translate-x-1/2 -translate-y-1/2"></div>
  </div>
);

export const Dashboard = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    setStats(StorageService.getStats());
  }, []);

  if (!stats) return <div className="p-8 text-center font-bold text-slate-400">جاري التحميل...</div>;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <DashboardCard 
          title="إجمالي المصروفات" 
          value={`${stats.totalExpenses.toLocaleString()} ج.م`} 
          icon={CreditCard} 
          bgClass="bg-gradient-to-br from-red-500 to-red-600"
          iconBgClass="bg-white/20"
        />
        <DashboardCard 
          title="قطع مباعة (مخزون)" 
          value={stats.totalOrders} 
          icon={ShoppingCart} 
          bgClass="bg-gradient-to-br from-emerald-500 to-emerald-600"
          iconBgClass="bg-white/20"
        />
        <DashboardCard 
          title="إجمالي المبيعات" 
          value={`${stats.totalSales.toLocaleString()} ج.م`} 
          icon={DollarSign} 
          bgClass="bg-gradient-to-br from-blue-600 to-blue-700"
          iconBgClass="bg-white/20"
        />
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
        <div className="flex items-center justify-between mb-8">
          <h3 className="font-black text-slate-800 text-xl flex items-center gap-3">
            <TrendingUp className="w-6 h-6 text-blue-600" />
            تحليلات الأداء والنشاط
          </h3>
        </div>
        <div className="text-center py-20 text-slate-400 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
           <div className="flex flex-col items-center gap-4">
              <TrendingUp size={48} className="text-slate-200" />
              <p className="font-bold text-lg">سيتم عرض الرسوم البيانية هنا بمجرد توفر بيانات كافية</p>
              <p className="text-sm">ابدأ بتسجيل عمليات البيع والمشتريات لعرض الرسوم البيانية</p>
           </div>
        </div>
      </div>
    </div>
  );
};