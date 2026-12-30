import { NextResponse, type NextRequest } from 'next/server'
import { rateLimit } from '@/lib/rate-limit'

const RATE_LIMITS = {
  strict: { limit: 10, windowMs: 60_000 },
  standard: { limit: 60, windowMs: 60_000 },
} as const

const STRICT_PREFIXES = [
  '/api/profile/record-game',
  '/api/profile/migrate',
  '/api/profile/increment-played',
  '/api/profile/settings',
  '/api/username/',
  '/api/stripe/',
  '/api/game/guest-start',
  '/api/game-plays',
  '/api/rooms/create',
  '/api/rooms/join',
  '/api/admin/',
  '/api/auth/email-otp/',
  '/api/auth/sign-in/',
]

function getTier(pathname: string): keyof typeof RATE_LIMITS {
  for (const prefix of STRICT_PREFIXES) {
    if (pathname.startsWith(prefix)) return 'strict'
  }
  return 'standard'
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname.startsWith('/ingest')) return NextResponse.next()

  if (
    pathname.startsWith('/api/') &&
    !pathname.startsWith('/api/webhooks/') &&
    pathname !== '/api/auth/get-session'
  ) {
    const key =
      request.headers.get('cf-connecting-ip')?.trim() ||
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip')?.trim() ||
      'unknown'

    const tier = getTier(pathname)
    const { limit, windowMs } = RATE_LIMITS[tier]
    const result = rateLimit(key, { limit, windowMs, tier })

    if (!result.allowed) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        {
          status: 429,
          headers: {
            'Retry-After': String(Math.ceil(result.resetMs / 1000)),
            'X-RateLimit-Limit': String(limit),
            'X-RateLimit-Remaining': '0',
          },
        }
      )
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/api/:path*'],
}
