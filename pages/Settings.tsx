import React from 'react';
import { Database, HardDrive, Upload, AlertTriangle } from 'lucide-react';
import { Button } from '../components/UI';

export const Settings = () => {
    return (
        <div className="space-y-6">
            {/* Storage Info */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
                        <HardDrive className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="font-bold text-slate-800">التخزين المحلي</h3>
                        <p className="text-sm text-slate-500">عدد السجلات: 5</p>
                    </div>
                </div>
            </div>

            {/* Backup & Restore */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center gap-4">
                    <Upload className="w-10 h-10 text-slate-400" />
                    <h3 className="font-bold text-slate-700">نسخ احتياطي</h3>
                    <Button variant="secondary" className="w-full">تحميل نسخة</Button>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center gap-4">
                    <Database className="w-10 h-10 text-slate-400" />
                    <h3 className="font-bold text-slate-700">استعادة</h3>
                    <Button variant="secondary" className="w-full">استيراد ملف</Button>
                </div>
            </div>

            {/* Danger Zone */}
            <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                <h3 className="font-bold text-red-800 mb-4">منطقة الخطر</h3>
                <div className="flex items-center justify-between">
                    <div>
                        <p className="font-bold text-slate-800">حذف البيانات</p>
                        <p className="text-sm text-slate-500">لا يمكن التراجع عن هذا الإجراء</p>
                    </div>
                    <Button variant="danger">حذف الكل</Button>
                </div>
            </div>
        </div>
    );
};