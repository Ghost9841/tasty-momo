import '../globals.css'
import { Suspense } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { requireAdmin } from '@/lib/require-admin'
import { signOut } from '../(auth)/actions'
import { SmoothCursor } from '@/components/ui/smooth-cursor'

export const metadata: Metadata = {
  title: 'Dashboard | Tasty Momos',
  robots: { index: false, follow: false },
}

const links = [
  { href: '/dashboard', label: 'Overview' },
  { href: '/dashboard/menu', label: 'Menu' },
  { href: '/dashboard/hero', label: 'Hero dishes' },
  { href: '/dashboard/special', label: 'Special dishes' },
]

// Reads the session cookie, so it must live inside <Suspense> (request-time work).
async function AdminGate({ children }: { children: React.ReactNode }) {
  await requireAdmin()
  return <>{children}</>
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="min-h-screen bg-[#f3f5f4] text-[#121b2b]">
          <header className="border-b border-black/5 bg-white">
            <div className="mx-auto flex max-w-4xl flex-wrap items-center gap-x-6 gap-y-2 px-6 py-4">
              <span className="font-semibold">Tasty Momos · Dashboard</span>
              <nav className="flex flex-wrap gap-4 text-sm text-slate-600">
                {links.map((l) => (
                  <Link key={l.href} href={l.href} className="transition hover:text-[#ee7125]">
                    {l.label}
                  </Link>
                ))}
              </nav>
              <SmoothCursor/>
              <div className="ml-auto flex items-center gap-4 text-sm">
                <a href="/menu" target="_blank" className="text-[#ee7125] hover:underline">
                  View live menu ↗
                </a>
                <form action={signOut}>
                  <button type="submit" className="text-slate-500 transition hover:text-[#121b2b]">
                    Sign out
                  </button>
                </form>
              </div>
            </div>
          </header>

          <main className="mx-auto max-w-4xl px-6 py-10">
            <Suspense fallback={<p className="text-sm text-slate-500">Checking access…</p>}>
              <AdminGate>{children}</AdminGate>
            </Suspense>
          </main>
        </div>
      </body>
    </html>
  )
}
