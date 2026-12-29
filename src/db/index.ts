import 'server-only' // build error if this is ever imported into a client component
import { drizzle } from 'drizzle-orm/neon-http'

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not set (see .env.local)')
}

// Drizzle opens the Neon HTTP connection itself when given the connection string
export const db = drizzle(process.env.DATABASE_URL)