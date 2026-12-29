import type { Metadata } from 'next'
import Link from 'next/link'
import { requireAdmin } from '@/lib/auth'

export const metadata: Metadata = {
  title: 'Dashboard | Tasty Momos',
  robots: { index: false, follow: false },
}

const links = [
  { href: '/dashboard', label: 'Overview' },
  { href: '/dashboard/menu', label: 'Menu' },
  { href: '/dashboard/hero', label: 'Hero dishes' },
]

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin()

  return (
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
          <a href="/menu" target="_blank" className="ml-auto text-sm text-[#ee7125] hover:underline">
            View live menu ↗
          </a>
        </div>
      </header>

      {process.env.NODE_ENV !== 'production' && (
        <p className="bg-amber-100 px-6 py-2 text-center text-xs text-amber-900">
          Login isn&rsquo;t set up yet. This dashboard is only open while running locally and shows a 404 in production.
        </p>
      )}

      <main className="mx-auto max-w-4xl px-6 py-10">{children}</main>
    </div>
  )
}
