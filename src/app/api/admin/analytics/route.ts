export const dynamic = 'force-dynamic'

import { db } from '@/db'
import { tradeLogs } from '@/db/schema'
import { requireAdmin } from '@/lib/admin/auth'
import { eq, sql, desc } from 'drizzle-orm'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const admin = await requireAdmin()
    if (!admin.ok) return admin.response

    const section = request.nextUrl.searchParams.get('section')

    if (section === 'assets') {
      const rows = await db
        .select({
          assetId: tradeLogs.assetId,
          assetName: tradeLogs.assetName,
          totalTrades: sql<number>`count(*)`,
          totalBuys: sql<number>`coalesce(sum(case when ${tradeLogs.action} in ('buy', 'leverage_buy') then 1 else 0 end), 0)`,
          totalSells: sql<number>`coalesce(sum(case when ${tradeLogs.action} in ('sell', 'leverage_close') then 1 else 0 end), 0)`,
          totalShorts: sql<number>`coalesce(sum(case when ${tradeLogs.action} = 'short_sell' then 1 else 0 end), 0)`,
          totalVolume: sql<number>`coalesce(sum(cast(${tradeLogs.totalValue} as real)), 0)`,
          uniqueTraders: sql<number>`count(distinct ${tradeLogs.username})`,
        })
        .from(tradeLogs)
        .where(eq(tradeLogs.category, 'stock'))
        .groupBy(tradeLogs.assetId, tradeLogs.assetName)
        .orderBy(desc(sql`count(*)`))

      return NextResponse.json({ assets: rows })
    }

    if (section === 'trades') {
      const page = parseInt(request.nextUrl.searchParams.get('page') || '0', 10)
      const limit = 50

      const rows = await db
        .select({
          username: tradeLogs.username,
          gameId: tradeLogs.gameId,
          assetName: tradeLogs.assetName,
          action: tradeLogs.action,
          category: tradeLogs.category,
          quantity: tradeLogs.quantity,
          price: tradeLogs.price,
          totalValue: tradeLogs.totalValue,
          leverage: tradeLogs.leverage,
          profitLoss: tradeLogs.profitLoss,
          day: tradeLogs.day,
          createdAt: tradeLogs.createdAt,
        })
        .from(tradeLogs)
        .orderBy(desc(tradeLogs.createdAt))
        .limit(limit)
        .offset(page * limit)

      const [{ count }] = await db
        .select({ count: sql<number>`count(*)` })
        .from(tradeLogs)

      return NextResponse.json({ trades: rows, totalCount: count, page, limit })
    }

    if (section === 'properties') {
      const rows = await db
        .select({
          assetId: tradeLogs.assetId,
          assetName: tradeLogs.assetName,
          totalPurchases: sql<number>`coalesce(sum(case when ${tradeLogs.action} = 'buy_property' then 1 else 0 end), 0)`,
          totalSales: sql<number>`coalesce(sum(case when ${tradeLogs.action} = 'sell_property' then 1 else 0 end), 0)`,
          uniqueBuyers: sql<number>`count(distinct ${tradeLogs.username})`,
          avgPrice: sql<number>`coalesce(avg(case when ${tradeLogs.action} = 'buy_property' then cast(${tradeLogs.totalValue} as real) end), 0)`,
        })
        .from(tradeLogs)
        .where(eq(tradeLogs.category, 'property'))
        .groupBy(tradeLogs.assetId, tradeLogs.assetName)
        .orderBy(desc(sql`sum(case when ${tradeLogs.action} = 'buy_property' then 1 else 0 end)`))

      return NextResponse.json({ properties: rows })
    }

    if (section === 'pe') {
      const rows = await db
        .select({
          assetId: tradeLogs.assetId,
          assetName: tradeLogs.assetName,
          totalPurchases: sql<number>`coalesce(sum(case when ${tradeLogs.action} = 'buy_pe' then 1 else 0 end), 0)`,
          totalSales: sql<number>`coalesce(sum(case when ${tradeLogs.action} in ('sell_pe', 'pe_exit') then 1 else 0 end), 0)`,
          totalExits: sql<number>`coalesce(sum(case when ${tradeLogs.action} = 'pe_exit' then 1 else 0 end), 0)`,
          uniqueBuyers: sql<number>`count(distinct ${tradeLogs.username})`,
          avgPrice: sql<number>`coalesce(avg(case when ${tradeLogs.action} = 'buy_pe' then cast(${tradeLogs.totalValue} as real) end), 0)`,
          totalProfitLoss: sql<number>`coalesce(sum(cast(${tradeLogs.profitLoss} as real)), 0)`,
        })
        .from(tradeLogs)
        .where(eq(tradeLogs.category, 'private_equity'))
        .groupBy(tradeLogs.assetId, tradeLogs.assetName)
        .orderBy(desc(sql`sum(case when ${tradeLogs.action} = 'buy_pe' then 1 else 0 end)`))

      return NextResponse.json({ pe: rows })
    }

    return NextResponse.json({ error: 'Invalid section parameter' }, { status: 400 })
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    console.error('Admin analytics error:', message, error)
    return NextResponse.json(
      { error: `Analytics query failed: ${message}` },
      { status: 500 }
    )
  }
}
