export interface EndGameMessage {
  title: string
  emoji: string
  flavor: string
}

export interface PositionLossInfo {
  name: string
  pl: number
  leverage?: number
}

export const ECONOMIC_CATASTROPHE_LOSS = 1_000_000_000_000

// Descending, inclusive thresholds on the final deficit, after all positions and debt.
const LOSS_ENDINGS = [
  {
    minimum: ECONOMIC_CATASTROPHE_LOSS, title: 'ECONOMIC CATASTROPHE',
    flavor: 'Three countries have requested an explanation.',
  },
  {
    minimum: 100_000_000_000, title: 'EMERGENCY MEETING',
    flavor: 'The central bank would like you to step away from the keyboard.',
  },
  {
    minimum: 10_000_000_000, title: 'TOO BIG TO FAIL',
    flavor: 'The banks met all weekend. Turns out you weren’t.',
  },
  {
    minimum: 1_000_000_000, title: 'THE BANK’S PROBLEM',
    flavor: 'Your bank now calls every morning to ask how you slept.',
  },
  {
    minimum: 100_000_000, title: 'RISK MANAGEMENT',
    flavor: 'Your broker has a new training video. You’re in it.',
  },
  {
    minimum: 10_000_000, title: 'QUICK CALL',
    flavor: 'Your broker wants a quick word. There are six people on the call.',
  },
  {
    minimum: 1_000_000, title: 'JUST A DIP',
    flavor: 'You zoomed out until it looked like one.',
  },
  {
    minimum: 100_000, title: 'FINANCIAL GENIUS',
    flavor: 'Your best trade was the one you almost made.',
  },
  {
    minimum: 10_000, title: 'PERFECT TIMING',
    flavor: 'You called every move correctly. Usually the next morning.',
  },
  {
    minimum: 0, title: 'IN THE RED',
    flavor: 'You ran the numbers again. They stand by their decision.',
  },
]

const financialReasons = new Set(['IN_DEBT', 'BANKRUPT', 'MARGIN_CALLED', 'SHORT_SQUEEZED', 'ECONOMIC_CATASTROPHE'])

export function getLossEnding(reason: string, netWorth: number) {
  if (netWorth >= 0 || !financialReasons.has(reason)) return undefined
  return LOSS_ENDINGS.find(ending => -netWorth >= ending.minimum)
}

export const END_GAME_MESSAGES: Record<string, EndGameMessage> = {
  // Win outcome
  WIN: {
    title: 'MARKET CLOSED',
    emoji: '🏆',
    flavor: 'You finished ahead after debt. The rest is yours.',
  },

  BREAK_EVEN: {
    title: 'BREAK EVEN',
    emoji: '⚖️',
    flavor: 'Every dollar went to the bank. You finished exactly at zero.',
  },
  IN_DEBT: {
    title: 'IN THE RED',
    emoji: '📉',
    flavor: 'The market closed before you could cover your debt.',
  },

  // Loss outcomes
  BANKRUPT: {
    title: 'BANKRUPT',
    emoji: '💀',
    flavor: 'The debt collectors are calling. Your credit cards are maxed and you have nothing left. Game over.',
  },
  DECEASED: {
    title: 'DECEASED',
    emoji: '⚰️',
    flavor:
      "The back-alley surgery didn't go as planned. At least you died doing what you loved: making questionable financial decisions.",
  },
  IMPRISONED: {
    title: 'IMPRISONED',
    emoji: '⛓️',
    flavor:
      'Federal prison. 15 to 20. At least the meals are free. Your trading days are over... for now.',
  },
  MARGIN_CALLED: {
    title: 'MARGIN CALLED',
    emoji: '📞',
    flavor:
      "Your broker is on the line. They want their money back. Unfortunately, you don't have it.",
  },
  SHORT_SQUEEZED: {
    title: 'SHORT SQUEEZED',
    emoji: '🩳',
    flavor:
      'The market moved against you. Hard. Your short positions have consumed everything you own.',
  },
  FBI_INVESTIGATION: {
    title: 'FBI INVESTIGATION',
    emoji: '🚔',
    flavor:
      'The FBI has been building a case against you for months. Your schemes finally caught up. Game over.',
  },
}

export function getEndGameMessage(
  reasonOrWin: string,
  netWorth: number,
  worstPosition?: PositionLossInfo,
): EndGameMessage {
  const ending = getLossEnding(reasonOrWin, netWorth)
  if (ending) {
    let flavor = ending.flavor
    if (worstPosition && worstPosition.pl < 0) {
      const { leverage, name, pl } = worstPosition
      const trade = leverage ? `${leverage}× ${name} trade` : `${name} short`
      const loss = Math.abs(pl).toLocaleString('en-US', { maximumFractionDigits: 2 })
      flavor += ` Your ${trade} lost $${loss}.`
    }
    return { title: ending.title, flavor, emoji: '📉' }
  }

  return (
    END_GAME_MESSAGES[reasonOrWin] || {
      title: reasonOrWin || 'GAME OVER',
      emoji: '💀',
      flavor: 'Your career has ended.',
    }
  )
}
