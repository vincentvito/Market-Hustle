'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import type { DayCandle } from '@/lib/game/types'

function axis(price: number) {
  if (price >= 1_000_000) return (price / 1_000_000).toFixed(0) + 'M'
  if (price >= 1000) return (price / 1000).toFixed(0) + 'K'
  return price.toFixed(price >= 100 ? 0 : 1)
}

// Use the original chart's axes, day spacing and trend line at the available size.
export function CandlestickChart({ candles, maxDays }: { candles: DayCandle[]; maxDays: number }) {
  const frame = useRef<HTMLDivElement>(null)
  const [{ width, height }, setSize] = useState({ width: 420, height: 180 })
  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      setSize({ width, height })
    })
    observer.observe(frame.current!)
    return () => observer.disconnect()
  }, [])

  const low = Math.min(...candles.map(c => c.low))
  const high = Math.max(...candles.map(c => c.high))
  const padding = (high - low || 1) * .1
  const top = high + padding
  const bottom = low - padding
  const fontSize = width < 300 || height < 110 ? 10 : 12
  const levels = [top, (top + bottom) / 2, bottom]
  // A small move in gold can round every label to 2K.
  const compact = levels.map(axis)
  const labels = new Set(compact).size === levels.length ? compact
    : levels.map(price => price.toFixed(top - bottom >= 2 ? 0 : top - bottom >= .2 ? 1 : 2))
  const left = Math.max(width < 300 ? 32 : 40, ...labels.map(label => label.length * fontSize * .62 + 6))
  const step = Math.max(1, width - left - 8) / maxDays
  const x = (i: number) => left + (i + .5) * step
  const y = (price: number) => 8 + (height - 28) * (top - price) / (top - bottom)
  const last = candles.length - 1
  const color = (positive: boolean) => positive ? '#22c55e' : '#ef4444'

  // Reserve room for the latest day when two tick labels would touch.
  const labelStep = Math.ceil((2 * fontSize * .6 + 4) / step)
  const interval = Math.max(5, Math.ceil(labelStep / 5) * 5)

  return (
    <div className="trade-chart" role="img" aria-label="Price history" ref={frame}>
      <svg width="100%" height="100%" fontSize={fontSize} fill="#92a9c5" fontFamily="monospace">
        {levels.map((price, i) => (
          <g key={i}>
            <line x1={left} x2={width - 8} y1={y(price)} y2={y(price)} stroke="#18324a" strokeDasharray="2,2" />
            <text x={left - 4} y={y(price)} textAnchor="end" dominantBaseline="middle">{labels[i]}</text>
          </g>
        ))}
        {candles.map((c, i) => {
          const ink = color(c.close >= c.open)
          return (
            <g key={c.day}>
              <line x1={x(i)} x2={x(i)} y1={y(c.high)} y2={y(c.low)} stroke={ink} />
              <rect x={x(i) - step * .39} y={y(Math.max(c.open, c.close))}
                width={step * .78} height={Math.max(1, Math.abs(y(c.open) - y(c.close)))} fill={ink} />
              {(i === last || ((i === 0 || c.day % interval === 0) && last - i >= labelStep)) &&
                <text x={x(i)} y={height - 4} textAnchor="middle">{c.day}</text>}
            </g>
          )
        })}
        {last > 0 && <line x1={x(0)} y1={y(candles[0].close)} x2={x(last)} y2={y(candles[last].close)}
          stroke={color(candles[last].close >= candles[0].close)} strokeDasharray="4,2" opacity=".5" />}
      </svg>
    </div>
  )
}
