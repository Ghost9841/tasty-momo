'use server'

import { updateTag } from 'next/cache'
import { eq, max } from 'drizzle-orm'
import { db } from '@/db'
import { heroDishes, menuItems } from '@/db/schema'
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