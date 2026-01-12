import React, { useState } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { Button, Modal, Input, Select } from '../components/UI';
import { User, Role } from '../types';

// Mock data as StorageService user management is limited in this demo
const MOCK_USERS_LIST = [
    { id: '1', name: 'مدير النظام', role: 'admin' as Role, userCode: 'admin' },
    { id: '2', name: 'محمد أحمد', role: 'user' as Role, userCode: 'user1' }
];

export const Users = () => {
    const [users, setUsers] = useState(MOCK_USERS_LIST);
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                 <div></div>
                 <Button onClick={() => setIsModalOpen(true)} className="gap-2 bg-blue-600 shadow-blue-200 shadow-lg">
                    <Plus className="w-4 h-4" />
                    إضافة مستخدم
                 </Button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                <table className="w-full text-right text-sm">
                    <thead className="bg-slate-50/50 border-b border-slate-100">
                        <tr>
                            <th className="px-6 py-4 font-semibold text-slate-600">الاسم</th>
                            <th className="px-6 py-4 font-semibold text-slate-600 text-center">الصلاحية</th>
                            <th className="px-6 py-4 font-semibold text-slate-600 text-center">الإجراءات</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {users.map(user => (
                            <tr key={user.id} className="hover:bg-slate-50/50">
                                <td className="px-6 py-4 font-medium text-slate-800">
                                    <div className="flex flex-col">
                                        <span>{user.name}</span>
                                        <span className="text-xs text-slate-400 font-mono">{user.userCode}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-center">
                                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${user.role === 'admin' ? 'bg-purple-50 text-purple-700' : 'bg-slate-100 text-slate-600'}`}>
                                        {user.role}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex justify-center gap-2">
                                        <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors border border-slate-200">
                                            <Edit className="w-4 h-4" />
                                        </button>
                                        <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-slate-200">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="إضافة مستخدم">
                <div className="p-4 text-center text-slate-500">
                    ميزة إدارة المستخدمين غير مفعلة بالكامل في هذا العرض التوضيحي.
                </div>
            </Modal>
        </div>
    );
};