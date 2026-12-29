import 'server-only'
import { connection } from 'next/server'
import { asc } from 'drizzle-orm'
import { db } from '@/db/index'
import { categories, heroDishes, menuItems } from '@/db/schema'

/* The dashboard always reads fresh data from the database (never the cached copy
   the public pages use). connection() marks these as request-time reads. */

export async function getAdminMenu() {
  await connection()
  const [cats, items] = await Promise.all([
    db.select().from(categories).orderBy(asc(categories.sortOrder)),
    db.select().from(menuItems).orderBy(asc(menuItems.sortOrder), asc(menuItems.id)),
  ])
  return cats.map((c) => ({ ...c, items: items.filter((i) => i.categoryId === c.id) }))
}

export async function getAdminHero() {
  await connection()
  return db.select().from(heroDishes).orderBy(asc(heroDishes.sortOrder))
}
