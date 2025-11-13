import Link from 'next/link'
import ProfileScreen from '@/components/ProfileScreen'

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-md mx-auto bg-white shadow-2xl relative">
        <ProfileScreen />

        <div className="absolute top-4 right-4 flex gap-2 z-50">
          <Link
            href="/login"
            className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all bg-white/90 text-gray-700 border border-gray-200 hover:bg-yellow-400 hover:text-white hover:shadow-md"
          >
            Login
          </Link>
          <Link
            href="/"
            className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all bg-white/90 text-gray-700 border border-gray-200 hover:bg-yellow-400 hover:text-white hover:shadow-md"
          >
            Home
          </Link>
          <Link
            href="/profile"
            className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all bg-yellow-400 text-white shadow-md"
          >
            Profile
          </Link>
        </div>
      </div>
    </div>
  )
}
