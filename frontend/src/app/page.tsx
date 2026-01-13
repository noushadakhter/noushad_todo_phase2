// frontend/src/app/page.tsx
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] text-center">
      <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-4">
        Welcome to TodoApp
      </h1>
      <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl">
        The simple, elegant, and powerful way to manage your daily tasks.
        Log in or sign up to get started.
      </p>
      <div className="flex space-x-4">
        <Link 
          href="/login" 
          className="bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold text-lg hover:bg-blue-600 transition-colors"
        >
          Login
        </Link>
        <Link 
          href="/signup" 
          className="bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold text-lg hover:bg-gray-800 transition-colors"
        >
          Sign Up
        </Link>
      </div>
    </div>
  );
}
