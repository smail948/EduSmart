import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center px-4">
            <h1 className="text-6xl font-bold text-[#2563EB] mb-4">404</h1>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Page Not Found</h2>
            <p className="text-gray-500 mb-8 max-w-md">
                The page you are looking for does not exist or has been moved.
            </p>
            <div className="flex gap-4">
                <Link href="/dashboard">
                    <Button>Go to Dashboard</Button>
                </Link>
                <Link href="/">
                    <Button variant="outline">Go Home</Button>
                </Link>
            </div>
        </div>
    );
}
