import assert from 'node:assert/strict'
import test from 'node:test'
import { getEndGameMessage, getLossEnding } from '../src/lib/game/endGameMessages'

test('loss titles change at the exact deficit, including on older saved games', () => {
  const cutoffs = [
    [10_000, 'PERFECT TIMING'],
    [100_000, 'FINANCIAL GENIUS'],
    [1_000_000, 'JUST A DIP'],
    [10_000_000, 'QUICK CALL'],
    [100_000_000, 'RISK MANAGEMENT'],
    [1_000_000_000, 'THE BANK’S PROBLEM'],
    [10_000_000_000, 'TOO BIG TO FAIL'],
    [100_000_000_000, 'EMERGENCY MEETING'],
    [1_000_000_000_000, 'ECONOMIC CATASTROPHE'],
  ] as const
  for (const reason of ['IN_DEBT', 'BANKRUPT', 'MARGIN_CALLED', 'SHORT_SQUEEZED', 'ECONOMIC_CATASTROPHE']) {
    let previous = 'IN THE RED'
    assert.equal(getEndGameMessage(reason, -0.01).title, previous)
    for (const [amount, title] of cutoffs) {
      assert.equal(getEndGameMessage(reason, -amount + 0.01).title, previous)
      assert.equal(getEndGameMessage(reason, -amount).title, title)
      previous = title
    }
    assert.equal(getEndGameMessage(reason, -5e12).title, previous)
  }
})

test('position details do not override the final score or expose a raw floating point amount', () => {
  const margin = getEndGameMessage('MARGIN_CALLED', -1_000_000, {
    name: 'BTC', leverage: 10, pl: -14_800_000.1234,
  })
  assert.equal(margin.title, 'JUST A DIP')
  assert.ok(margin.flavor.endsWith('Your 10× BTC trade lost $14,800,000.12.'))
  const short = getEndGameMessage('SHORT_SQUEEZED', -25_000, { name: 'OIL', pl: -38_150 })
  assert.ok(short.flavor.endsWith('Your OIL short lost $38,150.'))
})

test('special endings and nonnegative balances keep their own messages', () => {
  assert.equal(getEndGameMessage('WIN', 1_000_000).title, 'MARKET CLOSED')
  assert.equal(getEndGameMessage('BREAK_EVEN', 0).title, 'BREAK EVEN')
  assert.equal(getLossEnding('BANKRUPT', 0), undefined)
  for (const reason of ['IMPRISONED', 'DECEASED', 'FBI_INVESTIGATION']) {
    assert.equal(getEndGameMessage(reason, -2e12).title, reason.replaceAll('_', ' '))
  }
})
