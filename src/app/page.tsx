import Image from "next/image";
import { SignedIn, SignedOut, useUser } from "@clerk/nextjs";

export default function Home() {
  return (
    <div className="font-sans min-h-screen p-8 pt-20">
      <main className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Welcome to{" "}
            <span className="text-blue-600 dark:text-blue-400">
              FlashyCardyCourse
            </span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Master any subject with intelligent flashcards powered by Clerk authentication
          </p>
        </div>

        {/* Authentication-aware content */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold mb-4 text-green-600 dark:text-green-400">
              🎯 Public Features
            </h2>
            <ul className="space-y-2 text-gray-600 dark:text-gray-300">
              <li>• Browse sample flashcards</li>
              <li>• View course previews</li>
              <li>• Learn about our platform</li>
            </ul>
            <SignedOut>
              <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-md">
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  Sign in to unlock personalized features!
                </p>
              </div>
            </SignedOut>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold mb-4 text-purple-600 dark:text-purple-400">
              🔐 Member Features
            </h2>
            <SignedIn>
              <UserProfileSection />
            </SignedIn>
            <SignedOut>
              <div className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>• Create custom flashcard sets</li>
                <li>• Track your learning progress</li>
                <li>• Access premium content</li>
                <li>• Sync across devices</li>
              </div>
              <div className="mt-4 p-4 bg-amber-50 dark:bg-amber-900/20 rounded-md">
                <p className="text-sm text-amber-800 dark:text-amber-200">
                  Sign up to access these features!
                </p>
              </div>
            </SignedOut>
          </div>
        </div>

        {/* Demo Section */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 p-8 rounded-lg mb-12">
          <h2 className="text-3xl font-bold text-center mb-6">
            🚀 Clerk Integration Demo
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔐</span>
              </div>
              <h3 className="font-semibold mb-2">Secure Authentication</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Powered by Clerk's robust auth system
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="font-semibold mb-2">Instant Setup</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Get started in minutes with Next.js App Router
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎨</span>
              </div>
              <h3 className="font-semibold mb-2">Beautiful UI</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Seamlessly integrated with your design
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center text-gray-500 dark:text-gray-400">
          <p>Built with Next.js, Clerk, and ❤️</p>
        </footer>
      </main>
    </div>
  );
}

function UserProfileSection() {
  const { user } = useUser();
  
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
          <span className="text-lg">👋</span>
        </div>
        <div>
          <p className="font-medium">Welcome back!</p>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            {user?.firstName || user?.emailAddresses[0]?.emailAddress}
          </p>
        </div>
      </div>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span>Your Progress:</span>
          <span className="text-green-600 dark:text-green-400">85%</span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div className="bg-green-500 h-2 rounded-full" style={{ width: '85%' }}></div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div className="text-center p-2 bg-gray-50 dark:bg-gray-700 rounded">
          <div className="font-semibold text-lg">12</div>
          <div className="text-gray-600 dark:text-gray-300">Card Sets</div>
        </div>
        <div className="text-center p-2 bg-gray-50 dark:bg-gray-700 rounded">
          <div className="font-semibold text-lg">247</div>
          <div className="text-gray-600 dark:text-gray-300">Cards Studied</div>
        </div>
      </div>
    </div>
  );
}
