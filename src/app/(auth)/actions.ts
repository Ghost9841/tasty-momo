'use server'

import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth/server'

export type AuthState = { error: string; email?: string } | null

const str = (v: FormDataEntryValue | null) => String(v ?? '').trim()

export async function signUpWithEmail(_prev: AuthState, fd: FormData): Promise<AuthState> {
  const email = str(fd.get('email'))
  const name = str(fd.get('name'))
  const password = String(fd.get('password') ?? '')

  if (!name || !email) return { error: 'Name and email are required.', email }
  if (password.length < 8) return { error: 'Password must be at least 8 characters.', email }

  const { error } = await auth.signUp.email({ email, name, password })
  if (error) return { error: error.message || 'Could not create the account.', email }

  redirect('/dashboard')
}

export async function signInWithEmail(_prev: AuthState, fd: FormData): Promise<AuthState> {
  const email = str(fd.get('email'))
  const password = String(fd.get('password') ?? '')
  if (!email || !password) return { error: 'Enter your email and password.', email }

  const { error } = await auth.signIn.email({ email, password })
  if (error) return { error: error.message || 'Wrong email or password.', email }

  redirect('/dashboard')
}

export async function signOut() {
  await auth.signOut()
  redirect('/sign-in')
}
