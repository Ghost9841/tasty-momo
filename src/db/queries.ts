import 'server-only'
import { cacheLife, cacheTag } from 'next/cache'
import { asc, eq } from 'drizzle-orm'
import { db } from './index'
import { categories, heroDishes, menuItems } from './schema'
import { formatPrice } from '@/lib/price'
// Same shapes the components already use, so they barely change.
// (These point at the folder your seed script imports from. Adjust if yours differs.)
import type { Item, Section } from '@/app/(main)/menu/menuData'
import type { Dish } from '@/app/(main)/menu/dataMomo'

/* Both functions are cached ("use cache") so the /menu page can be built ahead of time.
   - cacheTag: the dashboard calls updateTag('menu') / updateTag('hero') after a save,
     so the site updates immediately.
   - cacheLife('minutes'): safety net, so even a change made directly in the database
     shows up within about a minute. */

/* Menu sections for the /menu page, in the order set by sortOrder. */
export async function getMenu(): Promise<Section[]> {
  'use cache'
  cacheLife('minutes')
  cacheTag('menu')

  const [cats, items] = await Promise.all([
    db.select().from(categories).orderBy(asc(categories.sortOrder)),
    db.select().from(menuItems).orderBy(asc(menuItems.sortOrder)),
  ])

  return cats
    .map((c): Section => {
      // group by subgroup (e.g. Drinks: Cold / Hot), keeping the order items first appear in
      const groups = new Map<string | null, Item[]>()
      for (const i of items.filter((x) => x.categoryId === c.id)) {
        const list = groups.get(i.subgroup) ?? []
        list.push({
          name: i.name,
          price: formatPrice(i.pricePence),
          note: i.note ?? undefined,
          includes: i.includes ?? undefined,
          soldOut: i.soldOut,
        })
        groups.set(i.subgroup, list)
      }
      return {
        id: c.slug,
        nav: c.navLabel,
        title: c.title,
        intro: c.intro ?? undefined,
        layout: c.layout,
        blocks: [...groups].map(([title, list]) => ({ title: title ?? undefined, items: list })),
      }
    })
    .filter((s) => s.blocks.length > 0) // hide a section once it has no items
}

/* The momo shown in the hero (only the ones marked active). */
export async function getHeroDishes(): Promise<Dish[]> {
  'use cache'
  cacheLife('minutes')
  cacheTag('hero')

  const rows = await db
    .select()
    .from(heroDishes)
    .where(eq(heroDishes.active, true))
    .orderBy(asc(heroDishes.sortOrder))

  return rows.map((r) => ({
    id: r.slug,
    line1: r.line1,
    line2: r.line2,
    accent: r.accent,
    price: formatPrice(r.pricePence),
    tagline: r.tagline,
    blurb: r.blurb,
    details: r.details,
    image: r.imageUrl,
  }))
}