import {
  boolean,
  integer,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core'

/* Prices are stored in pence (799 = £7.99) so there are no rounding bugs.
   Format them for display with formatPrice() from src/lib/price.ts. */

export const layoutEnum = pgEnum('layout', ['list', 'cards'])

// One row per menu section (Sides, Soup, Momo, ...)
export const categories = pgTable('categories', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(), // the #anchor, e.g. "sides"
  navLabel: text('nav_label').notNull(),
  title: text('title').notNull(),
  intro: text('intro'),
  layout: layoutEnum('layout').notNull().default('list'),
  sortOrder: integer('sort_order').notNull().default(0),
})

// One row per dish on the menu page
export const menuItems = pgTable('menu_items', {
  id: serial('id').primaryKey(),
  categoryId: integer('category_id')
    .notNull()
    .references(() => categories.id, { onDelete: 'cascade' }),
  subgroup: text('subgroup'), // e.g. "Cold" / "Hot" inside Drinks
  name: text('name').notNull(),
  pricePence: integer('price_pence').notNull(),
  note: text('note'),
  includes: text('includes').array(), // for set/platter cards
  soldOut: boolean('sold_out').notNull().default(false),
  sortOrder: integer('sort_order').notNull().default(0),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
})

// The five momo in the hero showcase
export const heroDishes = pgTable('hero_dishes', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  line1: text('line1').notNull(),
  line2: text('line2').notNull(),
  accent: text('accent').notNull(),
  pricePence: integer('price_pence').notNull(),
  tagline: text('tagline').notNull(),
  blurb: text('blurb').notNull(),
  details: text('details').array().notNull(),
  imageUrl: text('image_url').notNull(), // later: a Vercel Blob link
  sortOrder: integer('sort_order').notNull().default(0),
  active: boolean('active').notNull().default(true),
})

// The "Our Special Dishes" cards on the home page
export const specialDishes = pgTable('special_dishes', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description').notNull().default(''),
  pricePence: integer('price_pence').notNull(),
  imageUrl: text('image_url').notNull(), // Cloudinary link (or a local /public path)
  sortOrder: integer('sort_order').notNull().default(0),
  active: boolean('active').notNull().default(true),
})

export type Category = typeof categories.$inferSelect
export type MenuItem = typeof menuItems.$inferSelect
export type HeroDish = typeof heroDishes.$inferSelect
export type SpecialDish = typeof specialDishes.$inferSelect
