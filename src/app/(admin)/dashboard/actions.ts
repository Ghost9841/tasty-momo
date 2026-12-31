'use server'

import { updateTag } from 'next/cache'
import { asc, count, eq, max } from 'drizzle-orm'
import { db } from '@/db'
import { heroDishes, menuItems, specialDishes } from '@/db/schema'
import { parsePrice } from '@/lib/price'
import { requireAdmin } from '@/lib/require-admin'
import { isAllowedImageUrl } from '@/lib/images'
import type { ActionState } from './types'

/* Every action starts with requireAdmin(). After a write, updateTag() throws away the
   cached copy the public pages use, so the live site shows the change straight away. */

const text = (v: FormDataEntryValue | null) => String(v ?? '').trim()
const lines = (v: FormDataEntryValue | null) =>
  String(v ?? '').split(/\r?\n/).map((s) => s.trim()).filter(Boolean)

export async function saveMenuItem(fd: FormData): Promise<ActionState> {
  await requireAdmin()
  const id = Number(fd.get('id'))
  const name = text(fd.get('name'))
  const pricePence = parsePrice(text(fd.get('price')))

  if (!Number.isInteger(id)) return { ok: false, message: 'Unknown item' }
  if (!name) return { ok: false, message: 'Name is required' }
  if (pricePence === null) return { ok: false, message: 'Enter a price like 7.99' }

  const includes = fd.has('includes') ? lines(fd.get('includes')) : undefined

  await db
    .update(menuItems)
    .set({
      name,
      pricePence,
      note: text(fd.get('note')) || null,
      soldOut: fd.get('soldOut') === 'on',
      ...(includes ? { includes: includes.length ? includes : null } : {}),
      updatedAt: new Date(),
    })
    .where(eq(menuItems.id, id))

  updateTag('menu')
  return { ok: true, message: 'Saved' }
}

export async function addMenuItem(fd: FormData): Promise<ActionState> {
  await requireAdmin()
  const categoryId = Number(fd.get('categoryId'))
  const name = text(fd.get('name'))
  const pricePence = parsePrice(text(fd.get('price')))

  if (!Number.isInteger(categoryId)) return { ok: false, message: 'Unknown section' }
  if (!name) return { ok: false, message: 'Name is required' }
  if (pricePence === null) return { ok: false, message: 'Enter a price like 7.99' }

  const [{ top }] = await db
    .select({ top: max(menuItems.sortOrder) })
    .from(menuItems)
    .where(eq(menuItems.categoryId, categoryId))

  await db.insert(menuItems).values({
    categoryId,
    name,
    pricePence,
    subgroup: text(fd.get('subgroup')) || null,
    sortOrder: (top ?? -1) + 1,
  })

  updateTag('menu')
  return { ok: true, message: 'Added' }
}

export async function deleteMenuItem(id: number): Promise<void> {
  await requireAdmin()
  if (!Number.isInteger(id)) return
  await db.delete(menuItems).where(eq(menuItems.id, id))
  updateTag('menu')
}

export async function saveHeroDish(fd: FormData): Promise<ActionState> {
  await requireAdmin()
  const id = Number(fd.get('id'))
  const pricePence = parsePrice(text(fd.get('price')))
  const accent = text(fd.get('accent'))
  const line1 = text(fd.get('line1'))
  const line2 = text(fd.get('line2'))
  const imageUrl = text(fd.get('imageUrl'))

  if (!Number.isInteger(id)) return { ok: false, message: 'Unknown dish' }
  if (!line1 || !line2) return { ok: false, message: 'Both title lines are required' }
  if (pricePence === null) return { ok: false, message: 'Enter a price like 7.99' }
  if (!/^#[0-9a-fA-F]{6}$/.test(accent)) return { ok: false, message: 'Pick a valid colour' }
  if (!isAllowedImageUrl(imageUrl)) return { ok: false, message: 'That photo isn\'t allowed. Upload it again.' }

  await db
    .update(heroDishes)
    .set({
      line1,
      line2,
      accent,
      imageUrl,
      pricePence,
      tagline: text(fd.get('tagline')),
      blurb: text(fd.get('blurb')),
      details: lines(fd.get('details')),
      active: fd.get('active') === 'on',
    })
    .where(eq(heroDishes.id, id))

  updateTag('hero')
  return { ok: true, message: 'Saved' }
}

/* ---------- Special dishes (home page) ---------- */

const MAX_SPECIAL = 8 // keeps the home page layout tidy

function checkSpecial(
  name: string,
  description: string,
  pricePence: number | null,
  imageUrl: string
): string | null {
  if (!name) return 'Name is required'
  if (name.length > 60) return 'Name is too long (60 characters max)'
  if (description.length > 160) return 'Description is too long (160 characters max)'
  if (pricePence === null) return 'Enter a price like 7.99'
  if (!imageUrl || !isAllowedImageUrl(imageUrl)) return 'Upload a photo first'
  return null
}

export async function saveSpecialDish(fd: FormData): Promise<ActionState> {
  await requireAdmin()
  const id = Number(fd.get('id'))
  const name = text(fd.get('name'))
  const description = text(fd.get('description'))
  const pricePence = parsePrice(text(fd.get('price')))
  const imageUrl = text(fd.get('imageUrl'))

  if (!Number.isInteger(id)) return { ok: false, message: 'Unknown dish' }
  const problem = checkSpecial(name, description, pricePence, imageUrl)
  if (problem || pricePence === null) return { ok: false, message: problem ?? 'Invalid price' }

  await db
    .update(specialDishes)
    .set({ name, description, pricePence, imageUrl, active: fd.get('active') === 'on' })
    .where(eq(specialDishes.id, id))

  updateTag('special')
  return { ok: true, message: 'Saved' }
}

export async function addSpecialDish(fd: FormData): Promise<ActionState> {
  await requireAdmin()
  const name = text(fd.get('name'))
  const description = text(fd.get('description'))
  const pricePence = parsePrice(text(fd.get('price')))
  const imageUrl = text(fd.get('imageUrl'))

  const problem = checkSpecial(name, description, pricePence, imageUrl)
  if (problem || pricePence === null) return { ok: false, message: problem ?? 'Invalid price' }

  const [{ n, top }] = await db
    .select({ n: count(), top: max(specialDishes.sortOrder) })
    .from(specialDishes)
  if (n >= MAX_SPECIAL) {
    return { ok: false, message: `The home page fits up to ${MAX_SPECIAL} dishes. Remove one first.` }
  }

  await db.insert(specialDishes).values({
    name,
    description,
    pricePence,
    imageUrl,
    sortOrder: (top ?? -1) + 1,
  })

  updateTag('special')
  return { ok: true, message: 'Added' }
}

export async function deleteSpecialDish(id: number): Promise<void> {
  await requireAdmin()
  if (!Number.isInteger(id)) return
  await db.delete(specialDishes).where(eq(specialDishes.id, id))
  updateTag('special')
}

export async function moveSpecialDish(id: number, dir: 'up' | 'down'): Promise<void> {
  await requireAdmin()
  const rows = await db
    .select({ id: specialDishes.id })
    .from(specialDishes)
    .orderBy(asc(specialDishes.sortOrder), asc(specialDishes.id))

  const i = rows.findIndex((r) => r.id === id)
  const j = dir === 'up' ? i - 1 : i + 1
  if (i < 0 || j < 0 || j >= rows.length) return

  // renumber 0..n-1 after the swap so equal sort values can never break the order
  const order = rows.map((r) => r.id)
  ;[order[i], order[j]] = [order[j], order[i]]
  for (const [pos, rid] of order.entries()) {
    await db.update(specialDishes).set({ sortOrder: pos }).where(eq(specialDishes.id, rid))
  }
  updateTag('special')
}
