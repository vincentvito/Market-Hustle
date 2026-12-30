import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { emailOTP, magicLink } from 'better-auth/plugins'
import { headers } from 'next/headers'
import { getDb } from '@/db'
import * as schema from '@/db/schema'
import { getEnvVar } from '@/lib/cf-env'
import { sendProWelcomeEmail, sendSignInOtpEmail } from '@/lib/email'

export interface SessionUser {
  id: string
  email: string
  name: string
}

const authCache = new WeakMap<object, Map<string, ReturnType<typeof createAuthInstance>>>()

function createAuthInstance(
  db: ReturnType<typeof getDb>,
  secret: string,
  baseURL: string,
) {
  const useSecureCookies = baseURL.startsWith('https://')

  return betterAuth({
    baseURL,
    secret,
    database: drizzleAdapter(db, {
      provider: 'sqlite',
      schema: {
        user: schema.users,
        session: schema.sessions,
        account: schema.accounts,
        verification: schema.verifications,
      },
    }),
    advanced: {
      cookiePrefix: 'mh',
      useSecureCookies,
      database: {
        generateId: () => crypto.randomUUID(),
      },
    },
    databaseHooks: {
      user: {
        create: {
          after: async (user) => {
            await db
              .insert(schema.profiles)
              .values({ id: user.id, tier: 'free', selectedTheme: 'arcade' })
              .onConflictDoNothing()
          },
        },
      },
    },
    plugins: [
      emailOTP({
        otpLength: 6,
        expiresIn: 600,
        sendVerificationOTP: async ({ email, otp }) => {
          await sendSignInOtpEmail(email, otp)
        },
      }),
      magicLink({
        expiresIn: 86400,
        sendMagicLink: async ({ email, url }) => {
          await sendProWelcomeEmail(email, url)
        },
      }),
    ],
    trustedOrigins: [
      'https://markethustle.game',
      'https://www.markethustle.game',
      'https://market-hustle.matteo-96f.workers.dev',
      'http://localhost:3000',
      'http://127.0.0.1:3000',
      'http://localhost:8787',
      'http://127.0.0.1:8787',
    ],
  })
}

export function getAuth() {
  const baseURL = getEnvVar('BETTER_AUTH_URL') || getEnvVar('NEXT_PUBLIC_APP_URL') || 'https://markethustle.game'
  const secret = getEnvVar('BETTER_AUTH_SECRET')
  if (!secret) {
    throw new Error('BETTER_AUTH_SECRET is required')
  }
  const db = getDb()
  const cacheKey = `${secret}:${baseURL}`
  let byKey = authCache.get(db)
  if (!byKey) {
    byKey = new Map()
    authCache.set(db, byKey)
  }
  let cached = byKey.get(cacheKey)
  if (!cached) {
    cached = createAuthInstance(db, secret, baseURL)
    byKey.set(cacheKey, cached)
  }
  return cached
}

export async function getSessionUser(request?: Request): Promise<SessionUser | null> {
  try {
    const auth = getAuth()
    const hdrs = request ? request.headers : await headers()
    const session = await auth.api.getSession({ headers: hdrs })
    if (!session?.user) return null
    return {
      id: session.user.id,
      email: session.user.email,
      name: session.user.name,
    }
  } catch (err) {
    console.error(
      JSON.stringify({
        event: 'auth_get_session_error',
        error: err instanceof Error ? err.message : String(err),
      })
    )
    return null
  }
}
