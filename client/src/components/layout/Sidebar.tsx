import React from 'react';
import Link from 'next/link';
import { Home, BookOpen, MessageSquare, BarChart2, Settings, LogOut } from 'lucide-react';

export const Sidebar = () => {
    const navItems = [
        { icon: Home, label: 'Dashboard', href: '/dashboard' },
        { icon: BookOpen, label: 'Library', href: '/dashboard/library' },
        { icon: MessageSquare, label: 'SmartCoder AI', href: '/dashboard/chat' },
        { icon: BarChart2, label: 'Progress', href: '/dashboard/progress' },
        { icon: Settings, label: 'Settings', href: '/dashboard/settings' },
    ];

    return (
        <div className="h-screen w-64 bg-white border-r border-gray-200 flex flex-col fixed left-0 top-0">
            <div className="p-6 border-b border-gray-100">
                <h1 className="text-2xl font-bold text-[#2563EB]">EduSmart</h1>
            </div>

            <nav className="flex-1 p-4 space-y-2">
                {navItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-blue-50 hover:text-[#2563EB] rounded-lg transition-colors"
                    >
                        <item.icon size={20} />
                        <span className="font-medium">{item.label}</span>
                    </Link>
                ))}
            </nav>

            <div className="p-4 border-t border-gray-100">
                <button className="flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-lg w-full transition-colors">
                    <LogOut size={20} />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </div>
    );
};
