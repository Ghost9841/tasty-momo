'use client'

import { useRef, useState, useTransition } from 'react'
import ImageUploader from '@/components/admin/ImageUploader'
import { addSpecialDish } from '../actions'
import type { ActionState } from '../types'
import { input, label, primaryBtn } from '../ui'

export default function AddSpecialForm({ full, max }: { full: boolean; max: number }) {
  const formRef = useRef<HTMLFormElement>(null)
  const [pending, start] = useTransition()
  const [state, setState] = useState<ActionState | null>(null)
  const [imageUrl, setImageUrl] = useState('')

  if (full) {
    return (
      <p className="rounded-2xl border border-dashed border-slate-300 p-4 text-sm text-slate-500">
        The home page fits up to {max} dishes. Delete one, or untick &ldquo;Show on the home page&rdquo;, to add another.
      </p>
    )
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    start(async () => {
      const res = await addSpecialDish(fd)
      setState(res)
      if (res.ok) {
        formRef.current?.reset()
        setImageUrl('')
        setTimeout(() => setState(null), 2500)
      }
    })
  }

  return (
    <details className="rounded-2xl border border-dashed border-slate-300 p-4">
      <summary className="cursor-pointer text-sm text-slate-600">+ Add a dish</summary>
      <form ref={formRef} onSubmit={onSubmit} className="mt-4 grid gap-3 sm:grid-cols-[1fr_7rem]">
        <input type="hidden" name="imageUrl" value={imageUrl} />

        <div className="flex items-center gap-4 sm:col-span-2">
          {imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={imageUrl} alt="" className="size-20 rounded-full object-contain ring-1 ring-black/5" />
          ) : (
            <div className="grid size-20 place-items-center rounded-full bg-slate-100 text-xs text-slate-400">
              No photo
            </div>
          )}
          <ImageUploader onUploaded={setImageUrl} label={imageUrl ? 'Change photo' : 'Upload photo'} />
        </div>

        <div>
          <label htmlFor="sp-name" className={label}>Name</label>
          <input id="sp-name" name="name" required maxLength={60} className={input} />
        </div>
        <div>
          <label htmlFor="sp-price" className={label}>Price (£)</label>
          <input id="sp-price" name="price" required inputMode="decimal" placeholder="0.00" className={input} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="sp-desc" className={label}>Description (160 characters max)</label>
          <textarea id="sp-desc" name="description" rows={2} maxLength={160} className={input} />
        </div>

        <div className="flex items-center gap-3 sm:col-span-2">
          <button type="submit" disabled={pending} className={primaryBtn}>
            {pending ? 'Adding…' : 'Add dish'}
          </button>
          <span role="status" className={`text-sm ${state?.ok ? 'text-green-700' : 'text-red-600'}`}>
            {state?.message}
          </span>
        </div>
      </form>
    </details>
  )
}
