import { Suspense } from 'react'
import { getAdminSpecial } from '@/db/admin-queries'
import { requireAdmin } from '@/lib/require-admin'
import SpecialDishForm from './SpecialDishForm'
import AddSpecialForm from './AddSpecialForm'

export const metadata = { title: 'Special dishes | Dashboard' }

const MAX = 8

export default function AdminSpecialPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold">Special dishes</h1>
      <p className="mt-2 text-sm text-slate-600">
        The featured dishes in &ldquo;Our Special Dishes&rdquo; on the home page (up to {MAX}). Use the arrows to
        change the order. Untick &ldquo;Show on the home page&rdquo; to hide one without deleting it.
      </p>
      <Suspense fallback={<p className="mt-8 text-sm text-slate-500">Loading…</p>}>
        <SpecialEditor />
      </Suspense>
    </div>
  )
}

async function SpecialEditor() {
  await requireAdmin()
  const dishes = await getAdminSpecial()

  return (
    <div className="mt-8 space-y-4">
      {dishes.map((d, i) => (
        <SpecialDishForm key={d.id} dish={d} isFirst={i === 0} isLast={i === dishes.length - 1} />
      ))}
      <AddSpecialForm full={dishes.length >= MAX} max={MAX} />
    </div>
  )
}
