import Link from 'next/link'
import { card } from './ui'

export default function DashboardHome() {
  return (
    <div>
      <h1 className="text-2xl font-semibold">Welcome back</h1>
      <p className="mt-2 text-sm text-slate-600">
        Change prices, mark things sold out, and update the hero dishes. Changes show on the
        website straight away.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <Link href="/dashboard/menu" className={`${card} transition hover:border-[#ee7125]`}>
          <h2 className="font-semibold">Menu</h2>
          <p className="mt-1 text-sm text-slate-600">Prices, names, notes, sold out, add or remove dishes.</p>
        </Link>
        <Link href="/dashboard/hero" className={`${card} transition hover:border-[#ee7125]`}>
          <h2 className="font-semibold">Hero dishes</h2>
          <p className="mt-1 text-sm text-slate-600">The momo shown at the top of the menu page.</p>
        </Link>
        <Link href="/dashboard/special" className={`${card} transition hover:border-[#ee7125]`}>
          <h2 className="font-semibold">Special dishes</h2>
          <p className="mt-1 text-sm text-slate-600">The featured dishes on the home page: photos, names, prices.</p>
        </Link>
      </div>
    </div>
  )
}
