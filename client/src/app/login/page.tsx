import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default function LoginPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 w-full max-w-md">
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-[#2563EB]">Welcome Back</h1>
                    <p className="text-gray-500">Sign in to continue to EduSmart</p>
                </div>

                <form className="space-y-4">
                    <Input label="Email Address" type="email" placeholder="john@example.com" />
                    <Input label="Password" type="password" placeholder="••••••••" />

                    <div className="flex justify-end">
                        <Link href="#" className="text-sm text-[#2563EB] hover:underline">Forgot password?</Link>
                    </div>

                    <Link href="/dashboard">
                        <Button className="w-full">Sign In</Button>
                    </Link>
                </form>

                <div className="mt-6 text-center text-sm text-gray-500">
                    Don't have an account? <Link href="/register" className="text-[#2563EB] font-medium hover:underline">Sign up</Link>
                </div>
            </div>
        </div>
    );
}
