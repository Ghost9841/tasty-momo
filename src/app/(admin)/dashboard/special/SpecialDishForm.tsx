'use client'

import { useState, useTransition } from 'react'
import { ArrowDown, ArrowUp, Trash2 } from 'lucide-react'
import ImageUploader from '@/components/admin/ImageUploader'
import { deleteSpecialDish, moveSpecialDish, saveSpecialDish } from '../actions'
import type { ActionState } from '../types'
import { card, input, label, primaryBtn } from '../ui'

type Dish = {
  id: number
  name: string
  description: string
  pricePence: number
  imageUrl: string
  active: boolean
}

const iconBtn =
  'rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-[#121b2b] disabled:opacity-30 disabled:hover:bg-transparent'

export default function SpecialDishForm({
  dish,
  isFirst,
  isLast,
}: {
  dish: Dish
  isFirst: boolean
  isLast: boolean
}) {
  const [saving, startSave] = useTransition()
  const [moving, startMove] = useTransition()
  const [deleting, startDelete] = useTransition()
  const [state, setState] = useState<ActionState | null>(null)
  const [imageUrl, setImageUrl] = useState(dish.imageUrl)
  const [confirming, setConfirming] = useState(false)
  const [desc, setDesc] = useState(dish.description)
  const photoChanged = imageUrl !== dish.imageUrl

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    startSave(async () => {
      const res = await saveSpecialDish(fd)
      setState(res)
      if (res.ok) setTimeout(() => setState(null), 2500)
    })
  }

  function onDelete() {
    if (!confirming) {
      setConfirming(true)
      setTimeout(() => setConfirming(false), 3000)
      return
    }
    startDelete(async () => {
      await deleteSpecialDish(dish.id)
    })
  }

  const id = (f: string) => `${f}-${dish.id}`

  return (
    <form onSubmit={onSubmit} className={`${card} grid gap-3 sm:grid-cols-[1fr_7rem]`}>
      <input type="hidden" name="id" value={dish.id} />
      <input type="hidden" name="imageUrl" value={imageUrl} />

      <div className="flex items-center gap-4 sm:col-span-2">
        {/* plain <img>: a preview doesn't need Next's image optimiser */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={imageUrl} alt="" className="size-20 rounded-full object-contain ring-1 ring-black/5" />
        <div>
          <ImageUploader onUploaded={setImageUrl} />
          <p className="mt-1 text-xs text-slate-500">
            {photoChanged
              ? 'New photo ready. Press Save to publish it.'
              : 'A square PNG with a transparent background looks best.'}
          </p>
        </div>
        <div className="ml-auto flex">
          <button type="button" aria-label="Move up" disabled={isFirst || moving} className={iconBtn}
            onClick={() => startMove(async () => { await moveSpecialDish(dish.id, 'up') })}>
            <ArrowUp size={18} />
          </button>
          <button type="button" aria-label="Move down" disabled={isLast || moving} className={iconBtn}
            onClick={() => startMove(async () => { await moveSpecialDish(dish.id, 'down') })}>
            <ArrowDown size={18} />
          </button>
        </div>
      </div>

      <div>
        <label htmlFor={id('name')} className={label}>Name</label>
        <input id={id('name')} name="name" required maxLength={60} defaultValue={dish.name} className={input} />
      </div>
      <div>
        <label htmlFor={id('price')} className={label}>Price (£)</label>
        <input id={id('price')} name="price" required inputMode="decimal" defaultValue={(dish.pricePence / 100).toFixed(2)} className={input} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={id('description')} className={label}>
          Description <span className="text-slate-400">({desc.length}/160)</span>
        </label>
        <textarea
          id={id('description')}
          name="description"
          rows={2}
          maxLength={160}
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          className={input}
        />
      </div>
      <label className="flex items-center gap-2 text-sm sm:col-span-2">
        <input type="checkbox" name="active" defaultChecked={dish.active} className="size-4 accent-[#ee7125]" />
        Show on the home page
      </label>

      <div className="flex items-center gap-3 sm:col-span-2">
        <button type="submit" disabled={saving} className={primaryBtn}>
          {saving ? 'Saving…' : 'Save'}
        </button>
        <span role="status" className={`text-sm ${state?.ok ? 'text-green-700' : 'text-red-600'}`}>
          {state?.message}
        </span>
        <button
          type="button"
          onClick={onDelete}
          disabled={deleting}
          className="ml-auto flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs text-slate-500 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
        >
          <Trash2 size={14} aria-hidden />
          {confirming ? 'Click again to delete' : 'Delete'}
        </button>
      </div>
    </form>
  )
}
