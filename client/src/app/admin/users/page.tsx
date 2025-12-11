import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { User, Trash2, Edit } from 'lucide-react';

export default function AdminUsersPage() {
    const users = [
        { id: 1, name: 'Student One', email: 'student1@example.com', role: 'STUDENT', status: 'Active' },
        { id: 2, name: 'Student Two', email: 'student2@example.com', role: 'STUDENT', status: 'Inactive' },
        { id: 3, name: 'Admin User', email: 'admin@example.com', role: 'ADMIN', status: 'Active' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800">User Management</h2>
                <Button>Add New User</Button>
            </div>

            <Card>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-gray-200">
                                <th className="pb-3 font-medium text-gray-500">Name</th>
                                <th className="pb-3 font-medium text-gray-500">Email</th>
                                <th className="pb-3 font-medium text-gray-500">Role</th>
                                <th className="pb-3 font-medium text-gray-500">Status</th>
                                <th className="pb-3 font-medium text-gray-500">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {users.map((user) => (
                                <tr key={user.id} className="group hover:bg-gray-50">
                                    <td className="py-4 flex items-center gap-3">
                                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500">
                                            <User size={16} />
                                        </div>
                                        <span className="font-medium text-gray-900">{user.name}</span>
                                    </td>
                                    <td className="py-4 text-gray-600">{user.email}</td>
                                    <td className="py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${user.role === 'ADMIN' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${user.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                            {user.status}
                                        </span>
                                    </td>
                                    <td className="py-4">
                                        <div className="flex gap-2">
                                            <button className="p-1 text-gray-400 hover:text-blue-600"><Edit size={18} /></button>
                                            <button className="p-1 text-gray-400 hover:text-red-600"><Trash2 size={18} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
}
