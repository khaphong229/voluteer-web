'use client'

import { useState } from 'react'
import Link from 'next/link'
import HomeScreen from '@/components/HomeScreen'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-vlt-bg-secondary">
      <div className="max-w-md mx-auto bg-card shadow-2xl relative">
        <HomeScreen />

        <div className="absolute top-4 right-4 flex gap-2 z-50">
          <Link
            href="/login"
            className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all bg-card/90 text-vlt-text-secondary border border-border hover:bg-vlt-primary hover:text-vlt-text-inverse hover:shadow-md"
          >
            Login
          </Link>
          <Link
            href="/"
            className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all bg-vlt-primary text-vlt-text-inverse shadow-md"
          >
            Home
          </Link>
          <Link
            href="/profile"
            className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all bg-card/90 text-vlt-text-secondary border border-border hover:bg-vlt-primary hover:text-vlt-text-inverse hover:shadow-md"
          >
            Profile
          </Link>
        </div>
      </div>
    </div>
  )
}
