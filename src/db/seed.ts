/* Loads your current menuData.ts + dataMomo.ts into the database.
   Run once:  npm run db:seed
   It refuses to run on a database that already has data (so it can't wipe the client's
   edits by accident). To overwrite on purpose:  npm run db:seed -- --force */
import { config } from 'dotenv'
config({ path: '.env.local' })

import { drizzle } from 'drizzle-orm/neon-http'
import { count } from 'drizzle-orm'
import * as schema from './schema'
// TODO: adjust these two paths to where your files actually live
import { MENU } from '../app/(main)/menu/menuData'
import { DISHES } from '../app/(main)/menu/dataMomo'

// "£7.99" -> 799
const toPence = (p: string) => Math.round(parseFloat(p.replace(/[^0-9.]/g, '')) * 100)

async function main() {
  const url = process.env.DATABASE_URL
  if (!url) throw new Error('DATABASE_URL is missing from .env.local')
  const db = drizzle(url)

  const [{ n }] = await db.select({ n: count() }).from(schema.categories)
  if (n > 0) {
    if (!process.argv.includes('--force')) {
      console.log(`The database already has ${n} categories. Not seeding (it would wipe edits). Use --force to overwrite.`)
      return
    }
    await db.delete(schema.menuItems)
    await db.delete(schema.categories)
    await db.delete(schema.heroDishes)
  }

  let itemTotal = 0
  for (const [ci, sec] of MENU.entries()) {
    const [cat] = await db
      .insert(schema.categories)
      .values({
        slug: sec.id,
        navLabel: sec.nav,
        title: sec.title,
        intro: sec.intro ?? null,
        layout: sec.layout,
        sortOrder: ci,
      })
      .returning({ id: schema.categories.id })

    let order = 0
    const rows = sec.blocks.flatMap((b) =>
      b.items.map((it) => ({
        categoryId: cat.id,
        subgroup: b.title ?? null,
        name: it.name,
        pricePence: toPence(it.price),
        note: it.note ?? null,
        includes: it.includes ?? null,
        sortOrder: order++,
      }))
    )
    await db.insert(schema.menuItems).values(rows)
    itemTotal += rows.length
  }

  await db.insert(schema.heroDishes).values(
    DISHES.map((d, i) => ({
      slug: d.id,
      line1: d.line1,
      line2: d.line2,
      accent: d.accent,
      pricePence: toPence(d.price),
      tagline: d.tagline,
      blurb: d.blurb,
      details: d.details,
      imageUrl: d.image,
      sortOrder: i,
    }))
  )

  console.log(`Done: ${MENU.length} categories, ${itemTotal} menu items, ${DISHES.length} hero dishes.`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})