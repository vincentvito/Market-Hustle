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

- Pixel Arcade request on branch `codex/pixel-arcade` from `codex/simpler-trading`. Use the title and gameplay renderings in design-concepts as visual references. Added a local pixel font and a selectable arcade theme, default for new players. Preserve previously saved layouts. Reworked the menu and existing Rooms and Leaderboards navigation.
- Generated three original WebP assets (garage, trading sprites and headline scenery). Verified desktop and mobile menus, leaderboard and intro in Chromium. The installed browser differs from the Playwright skill's pinned version, so the test copy uses the installed headless shell path.
- Connected the HUD, news artwork, market tiles, inline quantity, buy/sell and Next Day controls to the game store. The chart and advanced orders still open on tile tap. Shared trade precision with the original sheet.
- Corrected the shrinking desktop grid and long labels detected by viewport checks. Added property and private equity sprites, themed overlays and result styling. TypeScript passed and lint retained the existing hook warnings.
- Nine trading tests passed. Chromium guest flow passed intro and seven tutorial steps, quick orders, BTC and gold round trips, preset buy, portfolio, item details, news, credit and trust dialogs, actions and next day. Removed an unused remote font stylesheet after repeated slow reloads.
- Verified saved Modern, List, Bloomberg and Pixel Arcade selections on reload, a full 30-day guest run ending in debt and return to menu, and the production build. Verified the production preview after a 25% oil purchase on mobile and desktop. Browser checks used placeholder local service settings. Live accounts, billing, multiplayer and database-backed scores remain unverified. Local screenshots are in test-results/arcade/.

- Extended Pixel Arcade to the remaining homepage screens and opening story. Added original illustrations, a replay button, six scenes with touch and keyboard controls, consistent account and room screens, and shared accessible menu dialogs. Room invite links prefill the join form.
- Checked all six scenes in eight viewport sizes, including landscape phones. Walked through the seven-step tutorial into a trade, replay and skip, leaderboard filters, guide chapters, settings and sign-in. Used simulated responses for email delivery, room data and rankings. Live account, purchase and multiplayer operations remain unverified.
- Production build, TypeScript, lint and all nine trading tests passed with existing hook warnings. Local verification scripts and screenshots are in test-results/arcade/.

- Extended Pixel Arcade to the in-game dialogs and results. Added twelve illustrated banners, eight inventory sprites, three ending scenes, and a shared scorecard with replay, ranking, room and sharing controls. The upgrade dialog opens from the results button so the score stays visible.
- Checked trades, borrowing and trust controls, catalogs, nested dialogs, event choices, liquidation, investment results, elections, score export, replay and the return to menu. Completed 30-day guest runs in desktop and phone-sized Chromium. Used simulated states for rare events, paid accounts and room standings. Live accounts, billing, database-backed scores and multiplayer remain unverified.
- TypeScript and nine trading tests passed. The separate production preview passed build and lint with the branch's locked dependencies and placeholder service settings. Screenshots are in test-results/arcade/.
