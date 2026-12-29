import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth/server'

// GET /api/me -> the signed-in user (id, email, name), or 401. Handy to prove sign-up worked
// and to find your user id for ADMIN_USER_IDS. Safe to delete later.
export async function GET() {
  const { data } = await auth.getSession()
  const user = data?.user
  if (!user) {
    return NextResponse.json({ error: 'Not signed in' }, { status: 401 })
  }
  return NextResponse.json(
    { user: { id: user.id, email: user.email, name: user.name, emailVerified: user.emailVerified } },
    { headers: { 'Cache-Control': 'no-store' } }
  )
}
