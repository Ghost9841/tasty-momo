import 'server-only'
import { notFound } from 'next/navigation'

/* TEMPORARY gate until the real login is built.
   Call it at the top of the admin layout AND at the top of every admin server action
   (a layout check alone does not protect server actions).
   Open while running locally, closed (404) in production, so the dashboard cannot go live
   unprotected by accident. */
export async function requireAdmin() {
  if (process.env.NODE_ENV === 'production') notFound()
}
