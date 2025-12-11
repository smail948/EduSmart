import { Card } from '@/components/ui/Card';
import { Shield, Check } from 'lucide-react';

export default function AdminPermissionsPage() {
    const roles = ['Admin', 'Teacher', 'Student', 'Guest'];
    const permissions = [
        'View Content',
        'Create Content',
        'Delete Content',
        'Manage Users',
        'View Analytics',
        'Manage Settings'
    ];

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Roles & Permissions</h2>

            <Card>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-gray-200">
                                <th className="pb-4 font-medium text-gray-500 w-1/3">Permission</th>
                                {roles.map((role) => (
                                    <th key={role} className="pb-4 font-medium text-gray-500 text-center">{role}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {permissions.map((perm) => (
                                <tr key={perm} className="hover:bg-gray-50">
                                    <td className="py-4 font-medium text-gray-700 flex items-center gap-2">
                                        <Shield size={16} className="text-gray-400" />
                                        {perm}
                                    </td>
                                    {roles.map((role) => (
                                        <td key={role} className="py-4 text-center">
                                            <div className="flex justify-center">
                                                <input type="checkbox" className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500" defaultChecked={role === 'Admin'} />
                                            </div>
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
}
