'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { HeaderTransparencyBorder } from '@/components/visuals/header'

export default function TeamLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="w-screen min-h-screen landscape:parallax-team portrait:team-portrait pt-20 lg:pt-32 pb-20 text-center">
      <div className="h-20 sm:h-auto">
        <h2 className="title inline-block">Unser Team</h2>
      </div>
      <HeaderTransparencyBorder />

      {/* Navigation zwischen den beiden Unterseiten */}
      <nav className="flex justify-center gap-4 my-6">
        <Link
          href="/newteam/trainer"
          className={`px-6 py-2 rounded-full uppercase tracking-widest text-sm font-bold transition ${
            pathname === '/newteam/trainer'
              ? 'bg-white text-oxford-blue-900'
              : 'bg-black-950/60 text-oxford-blue-200 hover:bg-black-950/80'
          }`}
        >
          Trainerinnen
        </Link>
        <Link
          href="/newteam/vorstand"
          className={`px-6 py-2 rounded-full uppercase tracking-widest text-sm font-bold transition ${
            pathname === '/newteam/vorstand'
              ? 'bg-white text-oxford-blue-900'
              : 'bg-black-950/60 text-oxford-blue-200 hover:bg-black-950/80'
          }`}
        >
          Vorstand
        </Link>
      </nav>

      {children}
    </div>
  )
}
