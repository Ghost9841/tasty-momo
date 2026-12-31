'use client'

import { useState, useTransition } from 'react'
import { Trash2 } from 'lucide-react'
import { deleteMenuItem, saveMenuItem } from '../actions'
import type { ActionState } from '../types'
import { card, input, label, primaryBtn } from '../ui'

type Item = {
  id: number
  name: string
  pricePence: number
  note: string | null
  includes: string[] | null
  soldOut: boolean
}

export default function MenuItemRow({ item, showIncludes }: { item: Item; showIncludes: boolean }) {
  const [saving, startSave] = useTransition()
  const [deleting, startDelete] = useTransition()
  const [state, setState] = useState<ActionState | null>(null)
  const [confirming, setConfirming] = useState(false)

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    startSave(async () => {
      const res = await saveMenuItem(fd)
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
      await deleteMenuItem(item.id)
    })
  }

  return (
    <form onSubmit={onSubmit} className={`${card} grid gap-3 sm:grid-cols-[1fr_7rem_auto]`}>
      <input type="hidden" name="id" value={item.id} />

      <div>
        <label htmlFor={`name-${item.id}`} className={label}>Name</label>
        <input id={`name-${item.id}`} name="name" required defaultValue={item.name} className={input} />
      </div>
      <div>
        <label htmlFor={`price-${item.id}`} className={label}>Price (£)</label>
        <input
          id={`price-${item.id}`}
          name="price"
          required
          inputMode="decimal"
          defaultValue={(item.pricePence / 100).toFixed(2)}
          className={input}
        />
      </div>
      <label className="flex items-end gap-2 pb-2 text-sm">
        <input type="checkbox" name="soldOut" defaultChecked={item.soldOut} className="size-4 accent-[#ee7125]" />
        Sold out
      </label>

      <div className="sm:col-span-3">
        <label htmlFor={`note-${item.id}`} className={label}>Note (optional)</label>
        <input id={`note-${item.id}`} name="note" defaultValue={item.note ?? ''} className={input} />
      </div>

      {showIncludes && (
        <div className="sm:col-span-3">
          <label htmlFor={`inc-${item.id}`} className={label}>Includes (one per line)</label>
          <textarea
            id={`inc-${item.id}`}
            name="includes"
            rows={4}
            defaultValue={item.includes?.join('\n') ?? ''}
            className={input}
          />
        </div>
      )}

      <div className="flex items-center gap-3 sm:col-span-3">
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
