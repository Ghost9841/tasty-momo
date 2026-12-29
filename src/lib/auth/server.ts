import { createNeonAuth } from '@neon/auth/next/server'

// One instance for everything server-side: route handler, getSession(), signUp/signIn/signOut.
// NEON_AUTH_BASE_URL is written by `neon deploy`; NEON_AUTH_COOKIE_SECRET you generate yourself.
export const auth = createNeonAuth({
  baseUrl: process.env.NEON_AUTH_BASE_URL!,
  cookies: { secret: process.env.NEON_AUTH_COOKIE_SECRET! },
})
