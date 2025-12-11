import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default function RegisterPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 w-full max-w-md">
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-[#2563EB]">Create Account</h1>
                    <p className="text-gray-500">Join EduSmart today</p>
                </div>

                <form className="space-y-4">
                    <Input label="Full Name" type="text" placeholder="John Doe" />
                    <Input label="Email Address" type="email" placeholder="john@example.com" />
                    <Input label="Password" type="password" placeholder="••••••••" />

                    <div>
                        <label className="text-sm font-medium text-gray-700 block mb-1">Grade Level</label>
                        <select className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#2563EB]">
                            <option>Select Grade</option>
                            <option>BEM (4 AM)</option>
                            <option>BAC - Math</option>
                            <option>BAC - Science</option>
                            <option>BAC - Tech</option>
                        </select>
                    </div>

                    <Link href="/dashboard">
                        <Button className="w-full">Create Account</Button>
                    </Link>
                </form>

                <div className="mt-6 text-center text-sm text-gray-500">
                    Already have an account? <Link href="/login" className="text-[#2563EB] font-medium hover:underline">Sign in</Link>
                </div>
            </div>
        </div>
    );
}
