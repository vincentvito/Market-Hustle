import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url)
  const rawNext = requestUrl.searchParams.get('next') || '/'
  const safeNext = rawNext.startsWith('/') && !rawNext.startsWith('//') ? rawNext : '/'
  return NextResponse.redirect(new URL(safeNext, requestUrl.origin))
}
