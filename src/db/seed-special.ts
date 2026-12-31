/* One-off: loads the 4 special dishes that are hard-coded today into the database.
   Run:  npm run db:seed:special
   Refuses to run if the table already has rows, so it can't overwrite the client's edits. */
import { config } from 'dotenv'
config({ path: '.env.local' })

import { drizzle } from 'drizzle-orm/neon-http'
import { count } from 'drizzle-orm'
import { specialDishes } from './schema'

// Prices were "$12" placeholders; they become £12.00. Edit them in the dashboard.
const DISHES = [
  { name: 'Lumpia with Sauce', description: 'Lorem ipsum dolor sit , consectetur adipiscing elit, sed do eiusmod tempor', pricePence: 1200, imageUrl: '/landingpage/dish-1-1.png' },
  { name: 'Fish and Veggie', description: 'Lorem ipsum dolor sit , consectetur adipiscing elit, sed do eiusmod tempor', pricePence: 1200, imageUrl: '/landingpage/dish-2-1.png' },
  { name: 'Tofu Chili', description: 'Lorem ipsum dolor sit , consectetur adipiscing elit, sed do eiusmod tempor', pricePence: 1200, imageUrl: '/landingpage/dish-5.png' },
  { name: 'Egg and Cucumber', description: 'Lorem ipsum dolor sit , consectetur adipiscing elit, sed do eiusmod tempor', pricePence: 1200, imageUrl: '/landingpage/dish-4.png' },
]

async function main() {
  const url = process.env.DATABASE_URL
  if (!url) throw new Error('DATABASE_URL is missing from .env.local')
  const db = drizzle(url)

  const [{ n }] = await db.select({ n: count() }).from(specialDishes)
  if (n > 0) {
    console.log(`special_dishes already has ${n} rows. Not seeding.`)
    return
  }
  await db.insert(specialDishes).values(DISHES.map((d, i) => ({ ...d, sortOrder: i })))
  console.log(`Added ${DISHES.length} special dishes.`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
