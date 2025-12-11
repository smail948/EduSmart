import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default function AdminSettingsPage() {
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">System Settings</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card title="General Settings">
                    <div className="space-y-4">
                        <Input label="Platform Name" defaultValue="EduSmart" />
                        <Input label="Support Email" defaultValue="support@edusmart.dz" />
                        <div className="flex items-center justify-between pt-2">
                            <span className="font-medium text-gray-700">Maintenance Mode</span>
                            <input type="checkbox" className="toggle" />
                        </div>
                        <div className="flex justify-end pt-4">
                            <Button>Save Changes</Button>
                        </div>
                    </div>
                </Card>

                <Card title="Payment Settings">
                    <div className="space-y-4">
                        <Input label="Currency" defaultValue="DZD" />
                        <Input label="Tax Rate (%)" defaultValue="19" />
                        <div className="flex items-center justify-between pt-2">
                            <span className="font-medium text-gray-700">Enable PayPal</span>
                            <input type="checkbox" className="toggle" defaultChecked />
                        </div>
                        <div className="flex justify-end pt-4">
                            <Button>Update Payment Gateway</Button>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}
