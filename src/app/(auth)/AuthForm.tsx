'use client'

import { useActionState } from 'react'
import Link from 'next/link'
import type { AuthState } from './actions'
import Image from 'next/image'
import TastyMomoLogo from '@/../public/Tasty_momos_logo.png'

const field =
  'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#121b2b] outline-none transition placeholder:text-slate-400 focus:border-[#121b2b] focus:ring-2 focus:ring-[#121b2b]/10'
const label = 'mb-2 block text-xs font-medium text-[#121b2b]'

export default function AuthForm({
  mode,
  action,
}: {
  mode: 'sign-up' | 'sign-in'
  action: (prev: AuthState, fd: FormData) => Promise<AuthState>
}) {
  const [state, formAction, pending] = useActionState(action, null)
  const signUp = mode === 'sign-up'

  return (
    <main className="grid min-h-screen place-items-center bg-[#f3f5f4] px-6 py-16">
        <a
          href="#"
          className="flex flex-col items-center gap-2 font-medium"
        >
          <div className="flex size-32 items-center justify-center rounded-md">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 text-2xl font-bold">
              <Image src={TastyMomoLogo} alt='Logo Image' height={500} width={500} />
            </Link>
          </div>
        </a>
      <form
        action={formAction}
        className="w-full max-w-sm rounded-tl-[48px] rounded-tr-[14px] rounded-br-[48px] rounded-bl-[14px] bg-white p-8 shadow-[0_20px_40px_-24px_rgba(18,27,43,0.25)]"
      >

        <h1 className="mt-8 text-2xl font-semibold text-[#121b2b]">
          {signUp ? 'Create account' : 'Sign in'}
        </h1>

        <div className="mt-6 grid gap-4">
          {signUp && (
            <div>
              <label htmlFor="name" className={label}>Name</label>
              <input id="name" name="name" required autoComplete="name" className={field} />
            </div>
          )}
          <div>
            <label htmlFor="email" className={label}>Email</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              defaultValue={state?.email}
              className={field}
            />
          </div>
          <div>
            <label htmlFor="password" className={label}>Password</label>
            <input
              id="password"
              name="password"
              type="password"
              required
              minLength={signUp ? 8 : undefined}
              autoComplete={signUp ? 'new-password' : 'current-password'}
              className={field}
            />
          </div>
        </div>

        <p role="alert" className="mt-4 min-h-5 text-sm text-red-600">
          {state?.error}
        </p>

        <button
          type="submit"
          disabled={pending}
          className="mt-2 w-full rounded-bl-none rounded-tr-none rounded-xl bg-[#ee7125] px-6 py-3 text-sm text-white shadow-lg shadow-[#ee7125]/20 transition hover:bg-[#d9631d] disabled:opacity-60"
        >
          {pending ? 'Please wait…' : signUp ? 'Sign up' : 'Sign in'}
        </button>

        <p className="mt-5 text-center text-xs text-slate-500">
          {signUp ? (
            <>Already have an account? <Link href="/sign-in" className="text-[#ee7125] hover:underline">Sign in</Link></>
          ) : (
            <>New here? <Link href="/sign-up" className="text-[#ee7125] hover:underline">Create an account</Link></>
          )}
        </p>
      </form>
    </main>
  )
}
