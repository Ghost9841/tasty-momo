import { Suspense } from 'react'
import { getAdminHero } from '@/db/admin-queries'
import { requireAdmin } from '@/lib/require-admin'
import HeroDishForm from './HeroDishForm'

export const metadata = { title: 'Hero dishes | Dashboard' }

export default function AdminHeroPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold">Hero dishes</h1>
      <p className="mt-2 text-sm text-slate-600">
        The momo shown in the big showcase at the top of the menu page. Untick &ldquo;Show in the hero&rdquo; to hide one.
      </p>
      <Suspense fallback={<p className="mt-8 text-sm text-slate-500">Loading…</p>}>
        <HeroEditor />
      </Suspense>
    </div>
  )
}

async function HeroEditor() {
  await requireAdmin()
  const dishes = await getAdminHero()
  return (
    <div className="mt-8 space-y-4">
      {dishes.map((d) => (
        <HeroDishForm key={d.id} dish={d} />
      ))}
    </div>
  )
}
