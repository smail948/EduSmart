'use client';

import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { User, Bell, Lock } from 'lucide-react';

export default function SettingsPage() {
    const handleSave = () => {
        alert("Settings saved successfully!");
    };

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-[#0F172A]">Settings</h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Sidebar Navigation for Settings (Visual only for now) */}
                <Card className="lg:col-span-1 h-fit">
                    <nav className="space-y-1">
                        <button className="w-full flex items-center gap-3 px-3 py-2 bg-blue-50 text-[#2563EB] rounded-lg font-medium">
                            <User size={18} /> Profile
                        </button>
                        <button className="w-full flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg font-medium">
                            <Bell size={18} /> Notifications
                        </button>
                        <button className="w-full flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg font-medium">
                            <Lock size={18} /> Security
                        </button>
                    </nav>
                </Card>

                {/* Main Settings Content */}
                <div className="lg:col-span-2 space-y-6">
                    <Card title="Profile Information">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center text-gray-500">
                                <User size={40} />
                            </div>
                            <Button variant="outline" size="sm">Change Photo</Button>
                        </div>

                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Input label="First Name" defaultValue="John" />
                                <Input label="Last Name" defaultValue="Doe" />
                            </div>
                            <Input label="Email Address" defaultValue="john@example.com" />
                            <Input label="Grade Level" defaultValue="BAC - Mathematics" />

                            <div className="flex justify-end pt-4">
                                <Button onClick={handleSave}>Save Changes</Button>
                            </div>
                        </div>
                    </Card>

                    <Card title="Preferences">
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium">Email Notifications</p>
                                    <p className="text-sm text-gray-500">Receive updates about your progress</p>
                                </div>
                                <input type="checkbox" className="toggle" defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium">Dark Mode</p>
                                    <p className="text-sm text-gray-500">Switch between light and dark themes</p>
                                </div>
                                <input type="checkbox" className="toggle" />
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
