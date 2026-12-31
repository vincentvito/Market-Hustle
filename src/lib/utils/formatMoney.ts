const compact = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 2 })
const dollars = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export function formatBalance(value: number, signed = false) {
  const amount = Math.round(value * 100) / 100
  const abs = Math.abs(amount)
  const sign = amount < 0 ? '−' : signed && amount > 0 ? '+' : ''
  const text = abs >= 1_000_000 ? compact.format(abs)
    : Number.isInteger(abs) ? abs.toLocaleString('en-US') : dollars.format(abs)
  return sign + '$' + text
}

export function formatCompact(value: number): string {
  // Normalize -0 to 0
  if (Object.is(value, -0) || value === 0) return '$0'
  const absValue = Math.abs(value)
  const sign = value < 0 ? '-' : ''

  if (absValue >= 1_000_000_000) {
    return `${sign}$${(absValue / 1_000_000_000).toFixed(1)}B`
  }
  if (absValue >= 1_000_000) {
    return `${sign}$${(absValue / 1_000_000).toFixed(1)}M`
  }
  if (absValue >= 1_000) {
    return `${sign}$${(absValue / 1_000).toFixed(0)}K`
  }
  return `${sign}$${Math.round(absValue).toLocaleString('en-US')}`
}

export function formatNetWorth(value: number): { text: string; sizeClass: string } {
  // Normalize -0 to 0
  const v = Object.is(value, -0) ? 0 : value
  const text = `${v < 0 ? '-' : ''}$${Math.abs(v).toLocaleString('en-US')}`
  const digits = Math.floor(Math.abs(v)).toString().length

  // Dynamic sizing based on digit count
  if (digits >= 13) return { text, sizeClass: 'text-lg' }      // Trillions
  if (digits >= 10) return { text, sizeClass: 'text-xl' }      // Billions
  if (digits >= 7) return { text, sizeClass: 'text-2xl' }      // Millions
  return { text, sizeClass: 'text-3xl' }                       // Default
}

export function formatTradePrice(price: number): string {
  return price.toLocaleString('en-US', { maximumFractionDigits: 2 })
}

// Keep the full amount on trade previews and receipts, even above $1M.
export function formatTradeAmount(amount: number, signed = false) {
  const sign = amount < 0 ? '−' : signed && amount > 0 ? '+' : ''
  return sign + '$' + formatTradePrice(Math.abs(amount))
}

export function formatTradeReturn(percent: number, showPlus = true) {
  const magnitude = Math.abs(percent)
  const value = magnitude > 0 && magnitude < 0.1 ? magnitude.toPrecision(1) : magnitude.toFixed(1)
  return (percent < 0 ? '−' : showPlus ? '+' : '') + value + '%'
}

export function formatTradeResult(amount: number) {
  if (amount === 0) return 'Break even'
  return formatTradeAmount(amount, true) + (amount < 0 ? ' loss' : ' profit')
}

export function formatPrice(p: number): string {
  if (p >= 1_000_000) return `${(p / 1_000_000).toFixed(1)}M`
  if (p >= 1000) return `${(p / 1000).toFixed(1)}K`
  if (p >= 100) return p.toFixed(0)
  if (p >= 10) return p.toFixed(1)
  return p.toFixed(2)
}

export function formatLargePrice(value: number): string {
  if (value >= 1_000_000_000) return `$${(value / 1_000_000_000).toFixed(1)}B`
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`
  if (value >= 1_000) return `$${(value / 1_000).toFixed(0)}K`
  return `$${value.toFixed(0)}`
}
