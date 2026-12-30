'use client'

import type { DayCandle } from '@/lib/game/types'
import { formatBalance } from '@/lib/utils/formatMoney'

export function CandlestickChart({ candles }: { candles: DayCandle[] }) {
  if (!candles.length) return null

  const high = Math.max(...candles.map(c => c.high))
  const low = Math.min(...candles.map(c => c.low))
  const y = (price: number) => high === low ? 50 : 5 + 90 * (high - price) / (high - low)
  // Fit the days played. Keep labels outside the SVG so text never gets stretched.
  const step = 100 / candles.length
  const x = (index: number) => (index + 0.5) * step
  const width = Math.min(7, step * 0.7)
  const first = candles[0]
  const last = candles[candles.length - 1]
  const intervals = Math.min(4, candles.length - 1)
  const days = Array.from({ length: intervals + 1 }, (_, i) =>
    Math.round(i * (candles.length - 1) / (intervals || 1))
  )
  const labels = candles.length === 1 ? [high, low] : [high, (high + low) / 2, low]

  return (
    <div className="trade-chart" role="img"
      aria-label={`Price history through day ${last.day}. Low ${formatBalance(low)}, high ${formatBalance(high)}. Latest close ${formatBalance(last.close)}.`}>
      <div className="trade-axis">
        {labels.map((price, i) => <span key={i}>{formatBalance(price)}</span>)}
      </div>
      <div className="trade-plot">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {[5, 50, 95].map(row => (
            <line key={row} x1="0" x2="100" y1={row} y2={row} stroke="#24435c" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
          ))}
          {candles.map((candle, i) => {
            const color = candle.close >= candle.open ? '#4bf0ae' : '#ff6882'
            const open = y(candle.open)
            const close = y(candle.close)
            return (
              <g key={candle.day}>
                <line x1={x(i)} x2={x(i)} y1={y(candle.high)} y2={y(candle.low)}
                  stroke={color} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                <rect x={x(i) - width / 2} width={width} y={Math.min(open, close)} height={Math.max(2, Math.abs(open - close))} fill={color} />
              </g>
            )
          })}
        </svg>
        {candles.length === 1 && (
          <div className="trade-opening">
            <span>Open<strong>{formatBalance(first.open)}</strong></span>
            <span>Close<strong>{formatBalance(first.close)}</strong></span>
          </div>
        )}
        {days.map(i => (
          <span className="trade-day" key={i} style={{ left: `clamp(12px, ${x(i)}%, 100% - 12px)` }}>
            D{candles[i].day}
          </span>
        ))}
      </div>
    </div>
  )
}
