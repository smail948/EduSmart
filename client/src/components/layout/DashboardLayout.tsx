import React from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="min-h-screen bg-[#F8FAFC]">
            <Sidebar />
            <Header />
            <main className="pl-64 pt-16 p-6">
                {children}
            </main>
        </div>
    );
};
