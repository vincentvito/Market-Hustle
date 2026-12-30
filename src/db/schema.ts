import {
  sqliteTable,
  text,
  integer,
  real,
  uniqueIndex,
  index,
} from 'drizzle-orm/sqlite-core'

export const users = sqliteTable('user', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  emailVerified: integer('email_verified', { mode: 'boolean' }).notNull().default(false),
  image: text('image'),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
}, (table) => [
  index('idx_user_email').on(table.email),
])

export const sessions = sqliteTable('session', {
  id: text('id').primaryKey(),
  expiresAt: integer('expires_at', { mode: 'timestamp_ms' }).notNull(),
  token: text('token').notNull().unique(),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
  ipAddress: text('ip_address'),
  userAgent: text('user_agent'),
  userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
}, (table) => [
  index('idx_session_user_id').on(table.userId),
])

export const accounts = sqliteTable('account', {
  id: text('id').primaryKey(),
  accountId: text('account_id').notNull(),
  providerId: text('provider_id').notNull(),
  userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  accessToken: text('access_token'),
  refreshToken: text('refresh_token'),
  idToken: text('id_token'),
  accessTokenExpiresAt: integer('access_token_expires_at', { mode: 'timestamp_ms' }),
  refreshTokenExpiresAt: integer('refresh_token_expires_at', { mode: 'timestamp_ms' }),
  scope: text('scope'),
  password: text('password'),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
}, (table) => [
  index('idx_account_user_id').on(table.userId),
])

export const verifications = sqliteTable('verification', {
  id: text('id').primaryKey(),
  identifier: text('identifier').notNull(),
  value: text('value').notNull(),
  expiresAt: integer('expires_at', { mode: 'timestamp_ms' }).notNull(),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' }),
}, (table) => [
  index('idx_verification_identifier').on(table.identifier),
])

export const profiles = sqliteTable('profiles', {
  id: text('id').primaryKey(),
  username: text('username').unique(),
  tier: text('tier').notNull().default('free'),
  totalGamesPlayed: integer('total_games_played').notNull().default(0),
  totalEarnings: real('total_earnings').notNull().default(0),
  bestNetWorth: real('best_net_worth').notNull().default(0),
  winCount: integer('win_count').notNull().default(0),
  winStreak: integer('win_streak').notNull().default(0),
  currentStreak: integer('current_streak').notNull().default(0),
  gamesPlayedToday: integer('games_played_today').notNull().default(0),
  lastPlayedDate: text('last_played_date'),
  selectedTheme: text('selected_theme'),
  selectedDuration: integer('selected_duration'),
  unlockedAchievements: text('unlocked_achievements'),
  isAdmin: integer('is_admin', { mode: 'boolean' }).notNull().default(false),
})

export const subscriptions = sqliteTable('subscriptions', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().unique().references(() => profiles.id, { onDelete: 'cascade' }),
  stripeCustomerId: text('stripe_customer_id'),
  stripePaymentIntentId: text('stripe_payment_intent_id').unique(),
  status: text('status'),
  plan: text('plan'),
}, (table) => [
  index('idx_subscriptions_stripe_customer_id').on(table.stripeCustomerId),
  index('idx_subscriptions_user_id').on(table.userId),
])

export const webhookEvents = sqliteTable('webhook_events', {
  id: text('id').primaryKey(),
  eventType: text('event_type').notNull(),
  status: text('status').notNull().default('received'),
  payload: text('payload').notNull(),
  error: text('error'),
  processedAt: integer('processed_at', { mode: 'timestamp_ms' }),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }),
}, (table) => [
  index('idx_webhook_events_event_type').on(table.eventType),
  index('idx_webhook_events_status').on(table.status),
  index('idx_webhook_events_created_at').on(table.createdAt),
])

export const gameResults = sqliteTable('game_results', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: text('user_id').references(() => profiles.id, { onDelete: 'cascade' }),
  username: text('username'),
  gameId: text('game_id').notNull(),
  duration: integer('duration').notNull(),
  finalNetWorth: integer('final_net_worth').notNull(),
  profitPercent: text('profit_percent').notNull(),
  daysSurvived: integer('days_survived').notNull(),
  outcome: text('outcome').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }).$defaultFn(() => new Date()),
}, (table) => [
  index('idx_game_results_user_id').on(table.userId),
  index('idx_game_results_created_at').on(table.createdAt),
  index('idx_game_results_username').on(table.username),
  index('idx_game_results_dur_score_user').on(table.duration, table.finalNetWorth, table.username),
  index('idx_game_results_dur_created_score_user').on(table.duration, table.createdAt, table.finalNetWorth, table.username),
  uniqueIndex('idx_game_results_unique_game').on(table.username, table.gameId),
])

export const tradeLogs = sqliteTable('trade_logs', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  username: text('username').notNull(),
  gameId: text('game_id').notNull(),
  assetId: text('asset_id').notNull(),
  assetName: text('asset_name').notNull(),
  action: text('action').notNull(),
  category: text('category').notNull(),
  quantity: text('quantity'),
  price: text('price'),
  totalValue: text('total_value'),
  leverage: integer('leverage'),
  profitLoss: text('profit_loss'),
  day: integer('day').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }).$defaultFn(() => new Date()),
}, (table) => [
  index('idx_trade_logs_username').on(table.username),
  index('idx_trade_logs_game_id').on(table.gameId),
  index('idx_trade_logs_asset_id').on(table.assetId),
  index('idx_trade_logs_action').on(table.action),
  index('idx_trade_logs_category').on(table.category),
  index('idx_trade_logs_created_at').on(table.createdAt),
])

export const gamePlays = sqliteTable('game_plays', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: text('user_id').notNull().references(() => profiles.id, { onDelete: 'cascade' }),
  playedAt: integer('played_at', { mode: 'timestamp_ms' }).notNull().$defaultFn(() => new Date()),
}, (table) => [
  index('idx_game_plays_user_id').on(table.userId),
])

export const scenarios = sqliteTable('scenarios', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  title: text('title').notNull(),
  description: text('description'),
  duration: integer('duration').notNull(),
  status: text('status').notNull().default('draft'),
  days: text('days').notNull().default('[]'),
  initialPrices: text('initial_prices'),
  createdBy: text('created_by').references(() => profiles.id),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }).$defaultFn(() => new Date()),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).$defaultFn(() => new Date()),
}, (table) => [
  index('idx_scenarios_status').on(table.status),
  index('idx_scenarios_status_duration').on(table.status, table.duration),
  index('idx_scenarios_status_updated').on(table.status, table.updatedAt),
])

export const guestDailyPlays = sqliteTable('guest_daily_plays', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  ip: text('ip').notNull(),
  playedDate: text('played_date').notNull(),
  gamesPlayed: integer('games_played').notNull().default(1),
}, (table) => [
  uniqueIndex('idx_guest_daily_plays_ip_date').on(table.ip, table.playedDate),
  index('idx_guest_daily_plays_date').on(table.playedDate),
])

export const rooms = sqliteTable('rooms', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  code: text('code').notNull().unique(),
  hostId: text('host_id').notNull().references(() => profiles.id, { onDelete: 'cascade' }),
  status: text('status').notNull().default('lobby'),
  scenarioData: text('scenario_data'),
  gameDuration: integer('game_duration').notNull().default(30),
  maxPlayers: integer('max_players').notNull().default(8),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }).$defaultFn(() => new Date()),
  startedAt: integer('started_at', { mode: 'timestamp_ms' }),
  finishedAt: integer('finished_at', { mode: 'timestamp_ms' }),
}, (table) => [
  index('idx_rooms_code').on(table.code),
  index('idx_rooms_status').on(table.status),
  index('idx_rooms_host_id').on(table.hostId),
])

export const roomPlayers = sqliteTable('room_players', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  roomId: text('room_id').notNull().references(() => rooms.id, { onDelete: 'cascade' }),
  userId: text('user_id').notNull().references(() => profiles.id, { onDelete: 'cascade' }),
  username: text('username').notNull(),
  isHost: integer('is_host', { mode: 'boolean' }).notNull().default(false),
  isReady: integer('is_ready', { mode: 'boolean' }).notNull().default(false),
  currentDay: integer('current_day').notNull().default(0),
  currentNetWorth: integer('current_net_worth').notNull().default(50000),
  status: text('status').notNull().default('joined'),
  joinedAt: integer('joined_at', { mode: 'timestamp_ms' }).$defaultFn(() => new Date()),
}, (table) => [
  uniqueIndex('idx_room_players_unique').on(table.roomId, table.userId),
  index('idx_room_players_room_id').on(table.roomId),
])

export const roomResults = sqliteTable('room_results', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  roomId: text('room_id').notNull().references(() => rooms.id, { onDelete: 'cascade' }),
  userId: text('user_id').notNull().references(() => profiles.id, { onDelete: 'cascade' }),
  username: text('username').notNull(),
  finalNetWorth: integer('final_net_worth').notNull(),
  profitPercent: text('profit_percent').notNull(),
  daysSurvived: integer('days_survived').notNull(),
  outcome: text('outcome').notNull(),
  rank: integer('rank'),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }).$defaultFn(() => new Date()),
}, (table) => [
  uniqueIndex('idx_room_results_unique').on(table.roomId, table.userId),
  index('idx_room_results_room_id').on(table.roomId),
])
