
import 'server-only'
import { notFound, redirect } from 'next/navigation'
import { auth } from '@/lib/auth/server'

/* For API routes */
export async function getAdmin() {
  const { data } = await auth.getSession()
  const user = data?.user

  return user?.role === 'admin' ? user : null
}

/* For Server Components */
export async function requireAdmin() {
  const { data } = await auth.getSession()
  const user = data?.user

  if (!user) {
    redirect('/sign-in')
  }

  if (user.role !== 'admin') {
    notFound()
  }

  return user
}
