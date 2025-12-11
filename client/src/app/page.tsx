import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 bg-white border-b border-gray-100">
        <div className="text-2xl font-bold text-[#2563EB]">EduSmart</div>
        <div className="flex gap-4">
          <Link href="/login">
            <Button variant="outline">Log In</Button>
          </Link>
          <Link href="/register">
            <Button>Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex items-center justify-center bg-gradient-to-b from-blue-50 to-white px-4">
        <div className="text-center max-w-3xl">
          <h1 className="text-5xl font-bold text-[#0F172A] mb-6 leading-tight">
            Master Your Studies with <span className="text-[#2563EB]">AI-Powered</span> Learning
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            The ultimate platform for Algerian students (BEM & BAC).
            Smart summaries, interactive quizzes, and a personal AI tutor.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/register">
              <Button size="lg">Start Learning Now</Button>
            </Link>
            <Button variant="secondary" size="lg">View Demo</Button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-500 text-sm">
        © 2025 EduSmart. All rights reserved.
      </footer>
    </div>
  );
}
