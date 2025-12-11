import React from 'react';
import Link from 'next/link';
import { LayoutDashboard, Users, FileText, Settings, LogOut, Shield } from 'lucide-react';

export const AdminSidebar = () => {
    const navItems = [
        { icon: LayoutDashboard, label: 'Overview', href: '/admin' },
        { icon: Users, label: 'Users', href: '/admin/users' },
        { icon: FileText, label: 'Content', href: '/admin/content' },
        { icon: Shield, label: 'Permissions', href: '/admin/permissions' },
        { icon: Settings, label: 'Settings', href: '/admin/settings' },
    ];

    return (
        <div className="h-screen w-64 bg-[#1E293B] text-white flex flex-col fixed left-0 top-0">
            <div className="p-6 border-b border-gray-700 flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                    <Shield size={18} className="text-white" />
                </div>
                <h1 className="text-xl font-bold">EduSmart Admin</h1>
            </div>

            <nav className="flex-1 p-4 space-y-2">
                {navItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-gray-800 hover:text-white rounded-lg transition-colors"
                    >
                        <item.icon size={20} />
                        <span className="font-medium">{item.label}</span>
                    </Link>
                ))}
            </nav>

            <div className="p-4 border-t border-gray-700">
                <Link href="/login" className="flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-gray-800 rounded-lg w-full transition-colors">
                    <LogOut size={20} />
                    <span className="font-medium">Logout</span>
                </Link>
            </div>
        </div>
    );
};
