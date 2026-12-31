'use client'

import { useState, useTransition } from 'react'
import ImageUploader from '@/components/admin/ImageUploader'
import { saveHeroDish } from '../actions'
import type { ActionState } from '../types'
import { card, input, label, primaryBtn } from '../ui'

type Dish = {
  id: number
  line1: string
  line2: string
  accent: string
  pricePence: number
  tagline: string
  blurb: string
  details: string[]
  imageUrl: string
  active: boolean
}

export default function HeroDishForm({ dish }: { dish: Dish }) {
  const [pending, start] = useTransition()
  const [state, setState] = useState<ActionState | null>(null)
  const [imageUrl, setImageUrl] = useState(dish.imageUrl)
  const photoChanged = imageUrl !== dish.imageUrl

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    start(async () => {
      const res = await saveHeroDish(fd)
      setState(res)
      if (res.ok) setTimeout(() => setState(null), 2500)
    })
  }

  const id = (f: string) => `${f}-${dish.id}`

  return (
    <form onSubmit={onSubmit} className={`${card} grid gap-3 sm:grid-cols-2`}>
      <input type="hidden" name="id" value={dish.id} />
      <input type="hidden" name="imageUrl" value={imageUrl} />

      <div className="flex items-center gap-4 sm:col-span-2">
        {/* plain <img>: a preview doesn't need Next's image optimiser */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={imageUrl} alt="" className="size-16 rounded-full object-cover ring-1 ring-black/5" />
        <div>
          <ImageUploader onUploaded={setImageUrl} />
          <p className="mt-1 text-xs text-slate-500">
            {photoChanged
              ? 'New photo ready. Press Save to publish it.'
              : 'A square PNG with a transparent background looks best.'}
          </p>
        </div>
      </div>

      <div>
        <label htmlFor={id('line1')} className={label}>Title, light line</label>
        <input id={id('line1')} name="line1" required defaultValue={dish.line1} className={input} />
      </div>
      <div>
        <label htmlFor={id('line2')} className={label}>Title, bold line</label>
        <input id={id('line2')} name="line2" required defaultValue={dish.line2} className={input} />
      </div>
      <div>
        <label htmlFor={id('price')} className={label}>Price (£)</label>
        <input id={id('price')} name="price" required inputMode="decimal" defaultValue={(dish.pricePence / 100).toFixed(2)} className={input} />
      </div>
      <div>
        <label htmlFor={id('tagline')} className={label}>Short line next to the price</label>
        <input id={id('tagline')} name="tagline" defaultValue={dish.tagline} className={input} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={id('blurb')} className={label}>Description</label>
        <textarea id={id('blurb')} name="blurb" rows={2} defaultValue={dish.blurb} className={input} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={id('details')} className={label}>Details (one per line)</label>
        <textarea id={id('details')} name="details" rows={3} defaultValue={dish.details.join('\n')} className={input} />
      </div>
      <div className="flex items-center gap-3">
        <label htmlFor={id('accent')} className={label}>Colour</label>
        <input id={id('accent')} name="accent" type="color" defaultValue={dish.accent} className="h-9 w-14 cursor-pointer rounded-lg border border-slate-200" />
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="active" defaultChecked={dish.active} className="size-4 accent-[#ee7125]" />
        Show in the hero
      </label>

      <div className="flex items-center gap-3 sm:col-span-2">
        <button type="submit" disabled={pending} className={primaryBtn}>
          {pending ? 'Saving…' : 'Save'}
        </button>
        <span role="status" className={`text-sm ${state?.ok ? 'text-green-700' : 'text-red-600'}`}>
          {state?.message}
        </span>
      </div>
    </form>
  )
}