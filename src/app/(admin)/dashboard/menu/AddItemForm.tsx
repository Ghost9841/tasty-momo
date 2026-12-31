'use client'

import { useRef, useState, useTransition } from 'react'
import { addMenuItem } from '../actions'
import type { ActionState } from '../types'
import { input, label, primaryBtn } from '../ui'

export default function AddItemForm({
  categoryId,
  subgroups,
}: {
  categoryId: number
  subgroups: string[]
}) {
  const formRef = useRef<HTMLFormElement>(null)
  const [pending, start] = useTransition()
  const [state, setState] = useState<ActionState | null>(null)

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    start(async () => {
      const res = await addMenuItem(fd)
      setState(res)
      if (res.ok) {
        formRef.current?.reset()
        setTimeout(() => setState(null), 2500)
      }
    })
  }

  return (
    <details className="rounded-2xl border border-dashed border-slate-300 p-4">
      <summary className="cursor-pointer text-sm text-slate-600">+ Add an item</summary>
      <form ref={formRef} onSubmit={onSubmit} className="mt-4 grid gap-3 sm:grid-cols-[1fr_7rem]">
        <input type="hidden" name="categoryId" value={categoryId} />
        <div>
          <label htmlFor={`new-name-${categoryId}`} className={label}>Name</label>
          <input id={`new-name-${categoryId}`} name="name" required className={input} />
        </div>
        <div>
          <label htmlFor={`new-price-${categoryId}`} className={label}>Price (£)</label>
          <input id={`new-price-${categoryId}`} name="price" required inputMode="decimal" placeholder="0.00" className={input} />
        </div>
        {subgroups.length > 0 && (
          <div className="sm:col-span-2">
            <label htmlFor={`new-sub-${categoryId}`} className={label}>Group</label>
            <select id={`new-sub-${categoryId}`} name="subgroup" className={input} defaultValue={subgroups[0]}>
              {subgroups.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
        )}
        <div className="flex items-center gap-3 sm:col-span-2">
          <button type="submit" disabled={pending} className={primaryBtn}>
            {pending ? 'Adding…' : 'Add item'}
          </button>
          <span role="status" className={`text-sm ${state?.ok ? 'text-green-700' : 'text-red-600'}`}>
            {state?.message}
          </span>
        </div>
      </form>
    </details>
  )
}
