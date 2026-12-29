import 'server-only'
import { notFound, redirect } from 'next/navigation'
import { auth } from '@/lib/auth/server'

/* Call at the top of the admin gate AND at the top of every admin server action.
   Signing up is open to anyone (the auth endpoint is public), so being signed in is NOT enough.
   Only users whose id is listed in ADMIN_USER_IDS (comma-separated, set on the server) get in.
   If ADMIN_USER_IDS is empty, nobody does. */
export async function requireAdmin() {
  const { data } = await auth.getSession()
  const user = data?.user
  if (!user) redirect('/sign-in')

  const allowed = (process.env.ADMIN_USER_IDS ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
  if (!allowed.includes(user.id)) notFound()

  return user
}
