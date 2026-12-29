Original prompt: ok let's implement those 4 improvements in a new branch. keep it simple and stick to the current look and feel of the game.

- Branch `codex/simpler-trading`. Scope: readable prices, faster trades, clearer market clues and fair outcomes.
- Baseline playtest: the last advance rolled an extra day, a negative finish received a trophy, and the first startup ignored its displayed odds.

- Added percentage presets for trade sizing. Checked BTC partial buys and sells, Sell All, and gold Max on a mobile viewport.
- Removed the price range bars after review. Tapping the asset opens the existing chart.
- Made headlines immediate. A relevant clue appears alongside the main story, with extra headlines under More. Removed randomized prediction percentages and stopped scaling shared news definitions in place.
- Unified advance paths, ended runs on the displayed day, separated wins, break-even and debt, and removed the scripted startup jackpot. Added a local migration for the two new game result values.
- Applied SEC and divorce penalties to positive net worth outside the trust. Skipped the scripted SEC encounter for players with no trading activity or heat.
- Completed winning and losing guest runs in Chromium. The closing balance matched the final day in both. Checked the default grid, list and Bloomberg layouts, plus the chart and keyboard slider controls.
- Verified the production build, TypeScript, lint and nine tests in `tests/trading.spec.ts`. The build retains existing metadata and hook warnings. Local verification used placeholder service settings. The database migration and online leaderboard remain untested.
- Removed the watch list from the news panel. Verified on days 1 and 2 that the info popup shows the relevant assets, including a two-asset rumor, and that expanding More keeps the panel free of watch lists.
