import '../globals.css'
import { Suspense } from 'react'
import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import { requireAdmin } from '@/lib/require-admin'
import { SmoothCursor } from '@/components/ui/smooth-cursor'
import AdminSidebar from './AdminSidebar'

const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700'] })

export const metadata: Metadata = {
  title: 'Dashboard | Tasty Momos',
  robots: { index: false, follow: false },
}

// Reads the session cookie, so it must live inside <Suspense> (request-time work).
async function AdminGate({ children }: { children: React.ReactNode }) {
  await requireAdmin()
  return <>{children}</>
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${poppins.className} antialiased`}>
        <SmoothCursor />
        <div className="min-h-screen bg-[#f3f5f4] text-[#121b2b] lg:pl-64">
          <AdminSidebar />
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