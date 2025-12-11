import { AdminSidebar } from '@/components/admin/AdminSidebar';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-gray-100">
            <AdminSidebar />
            <main className="pl-64 p-8">
                {children}
            </main>
        </div>
    );
}
