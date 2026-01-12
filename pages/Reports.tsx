
import React from 'react';
import { FileSpreadsheet, Users, ShoppingBag, Truck, Wallet, FileText } from 'lucide-react';
import * as XLSX from 'xlsx';
import { StorageService } from '../services/storage';

const ReportCard = ({ title, desc, color, icon: Icon, onClick }: { title: string, desc: string, color: string, icon: any, onClick: () => void }) => (
    <button onClick={onClick} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-2xl hover:-translate-y-1 transition-all flex flex-col items-center justify-center gap-4 group text-center h-full w-full">
        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${color} group-hover:scale-110 transition-transform shadow-lg shadow-current/20`}>
            <Icon className="w-8 h-8 text-white" />
        </div>
        <div>
            <span className="font-black text-slate-800 block text-lg">{title}</span>
            <span className="text-xs text-slate-400 mt-1 block">{desc}</span>
        </div>
    </button>
);

export const Reports = () => {
    
    const exportToExcel = (data: any[], fileName: string) => {
        const ws = XLSX.utils.json_to_sheet(data);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "البيانات");
        XLSX.writeFile(wb, `${fileName}_${new Date().toISOString().split('T')[0]}.xlsx`);
    };

    const handleInventoryExport = () => {
        const products = StorageService.getProducts();
        const formatted = products.map(p => ({
            "الرمز": p.code,
            "الوصف": p.description,
            "الفئة": p.category,
            "سعر الشراء": p.purchasePrice,
            "سعر البيع": p.sellingPrice,
            "المخزون الكلي": p.stockStock + p.stockDrawer + p.stockStand
        }));
        exportToExcel(formatted, "مخزون_المحل");
    };

    const handleSalesExport = () => {
        const sales = StorageService.getSales();
        const flatData: any[] = [];

        sales.forEach(sale => {
            sale.items.forEach(item => {
                flatData.push({
                    "رقم الوصل": sale.id,
                    "التاريخ": new Date(sale.date).toLocaleDateString('ar-EG'),
                    "العميل": sale.customerName,
                    "الهاتف": sale.customerPhone,
                    "اسم الصنف": item.description,
                    "الكمية": item.quantity,
                    "سعر القطعة": item.unitPrice,
                    "إجمالي الصنف": item.total,
                    // تفاصيل المقاسات الطبية في تقرير المبيعات
                    "OD SPH (يمين)": item.linkedLensDetails?.od.sph || '-',
                    "OD CYL (يمين)": item.linkedLensDetails?.od.cyl || '-',
                    "OD AXIS (يمين)": item.linkedLensDetails?.od.axis || '-',
                    "OS SPH (يسار)": item.linkedLensDetails?.os.sph || '-',
                    "OS CYL (يسار)": item.linkedLensDetails?.os.cyl || '-',
                    "OS AXIS (يسار)": item.linkedLensDetails?.os.axis || '-',
                    "PD (مسافة)": item.linkedLensDetails?.pd || '-',
                    "نوع العدسة": item.linkedLensDetails?.lensType || '-',
                    "طريقة الدفع": sale.paymentMethod,
                    "المدفوع من الفاتورة": sale.paidAmount,
                    "المتبقي من الفاتورة": sale.remainingAmount,
                    "إجمالي الفاتورة الكاملة": sale.totalAmount
                });
            });
        });
        exportToExcel(flatData, "سجل_المبيعات_التفصيلي_بالمقاسات");
    };

    const handleCustomersExport = () => {
        const customers = StorageService.getCustomers();
        const flatData: any[] = [];
        
        customers.forEach(customer => {
            const customerSales = StorageService.getSalesByCustomer(customer.phone);
            
            customerSales.forEach(sale => {
                sale.items.forEach(item => {
                    flatData.push({
                        "اسم العميل": customer.name,
                        "رقم الهاتف": customer.phone,
                        "رقم الوصل": sale.id,
                        "تاريخ العملية": new Date(sale.date).toLocaleDateString('ar-EG'),
                        "الصنف المشتري": item.description,
                        "الكمية": item.quantity,
                        "سعر القطعة": item.unitPrice,
                        "إجمالي القيمة": item.total,
                        "OD SPH (يمين)": item.linkedLensDetails?.od.sph || '-',
                        "OD CYL (يمين)": item.linkedLensDetails?.od.cyl || '-',
                        "OD AXIS (يمين)": item.linkedLensDetails?.od.axis || '-',
                        "OS SPH (يسار)": item.linkedLensDetails?.os.sph || '-',
                        "OS CYL (يسار)": item.linkedLensDetails?.os.cyl || '-',
                        "OS AXIS (يسار)": item.linkedLensDetails?.os.axis || '-',
                        "PD (مسافة)": item.linkedLensDetails?.pd || '-',
                        "نوع العدسة": item.linkedLensDetails?.lensType || '-'
                    });
                });
            });
        });

        if (flatData.length === 0) {
            alert("لا يوجد سجلات عملاء لتصديرها");
            return;
        }

        exportToExcel(flatData, "سجل_العملاء_التفصيلي_بالمقاسات");
    };

    const handlePurchasesExport = () => {
        const purchases = StorageService.getPurchases();
        const flatData: any[] = [];
        purchases.forEach(p => {
            p.items.forEach(item => {
                flatData.push({
                    "رقم الفاتورة": p.id,
                    "التاريخ": new Date(p.date).toLocaleDateString('ar-EG'),
                    "المورد": p.supplierName,
                    "الصنف": item.description,
                    "الكمية": item.quantity,
                    "سعر الشراء": item.purchasePrice,
                    "الإجمالي": item.total
                });
            });
        });
        exportToExcel(flatData, "سجل_المشتريات");
    };

    const handleExpensesExport = () => {
        const expenses = StorageService.getExpenses();
        const formatted = expenses.map(e => ({
            "التاريخ": new Date(e.date).toLocaleDateString('ar-EG'),
            "الوصف": e.description,
            "الفئة": e.category,
            "المبلغ": e.amount
        }));
        exportToExcel(formatted, "سجل_المصروفات");
    };

    return (
        <div className="space-y-8">
            <div className="bg-gradient-to-l from-blue-600 to-indigo-700 p-10 rounded-[2.5rem] text-white shadow-xl relative overflow-hidden">
                 <div className="relative z-10">
                    <h1 className="text-3xl font-black mb-2 flex items-center gap-3">
                        <FileSpreadsheet className="w-8 h-8" />
                        التقارير الإدارية
                    </h1>
                    <p className="text-blue-100 font-medium">استخرج بياناتك بصيغة Excel لتحليل الأداء المالي وإدارة المقاسات بدقة.</p>
                 </div>
                 <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <ReportCard title="المخزون" desc="حالة الكميات والأسعار الحالية" color="bg-blue-500" icon={Truck} onClick={handleInventoryExport} />
                <ReportCard title="المبيعات التفصيلي" desc="تقرير يوميات المبيعات شامل المقاسات" color="bg-emerald-500" icon={ShoppingBag} onClick={handleSalesExport} />
                <ReportCard title="سجل العملاء" desc="تقرير المقاسات التاريخي لكل عميل" color="bg-orange-500" icon={Users} onClick={handleCustomersExport} />
                <ReportCard title="المشتريات" desc="فواتير التوريد وتكلفة البضاعة" color="bg-purple-500" icon={FileText} onClick={handlePurchasesExport} />
                <ReportCard title="المصروفات" desc="تقرير المصروفات والتشغيل" color="bg-rose-500" icon={Wallet} onClick={handleExpensesExport} />
            </div>
            
            <div className="p-6 bg-slate-100 border-2 border-dashed border-slate-200 rounded-3xl text-center text-slate-500 font-bold">
                جميع التقارير يتم تصديرها كملفات Excel تفصيلية تدعم الفلترة والبحث
            </div>
        </div>
    );
};
