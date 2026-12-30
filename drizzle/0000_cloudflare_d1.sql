CREATE TABLE IF NOT EXISTS "user" (
  "id" TEXT PRIMARY KEY NOT NULL,
  "name" TEXT NOT NULL,
  "email" TEXT NOT NULL UNIQUE,
  "email_verified" INTEGER NOT NULL DEFAULT 0,
  "image" TEXT,
  "created_at" INTEGER NOT NULL,
  "updated_at" INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS "idx_user_email" ON "user" ("email");

CREATE TABLE IF NOT EXISTS "session" (
  "id" TEXT PRIMARY KEY NOT NULL,
  "expires_at" INTEGER NOT NULL,
  "token" TEXT NOT NULL UNIQUE,
  "created_at" INTEGER NOT NULL,
  "updated_at" INTEGER NOT NULL,
  "ip_address" TEXT,
  "user_agent" TEXT,
  "user_id" TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_session_user_id" ON "session" ("user_id");

CREATE TABLE IF NOT EXISTS "account" (
  "id" TEXT PRIMARY KEY NOT NULL,
  "account_id" TEXT NOT NULL,
  "provider_id" TEXT NOT NULL,
  "user_id" TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  "access_token" TEXT,
  "refresh_token" TEXT,
  "id_token" TEXT,
  "access_token_expires_at" INTEGER,
  "refresh_token_expires_at" INTEGER,
  "scope" TEXT,
  "password" TEXT,
  "created_at" INTEGER NOT NULL,
  "updated_at" INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS "idx_account_user_id" ON "account" ("user_id");

CREATE TABLE IF NOT EXISTS "verification" (
  "id" TEXT PRIMARY KEY NOT NULL,
  "identifier" TEXT NOT NULL,
  "value" TEXT NOT NULL,
  "expires_at" INTEGER NOT NULL,
  "created_at" INTEGER,
  "updated_at" INTEGER
);
CREATE INDEX IF NOT EXISTS "idx_verification_identifier" ON "verification" ("identifier");

CREATE TABLE IF NOT EXISTS "profiles" (
  "id" TEXT PRIMARY KEY NOT NULL,
  "username" TEXT UNIQUE,
  "tier" TEXT NOT NULL DEFAULT 'free',
  "total_games_played" INTEGER NOT NULL DEFAULT 0,
  "total_earnings" REAL NOT NULL DEFAULT 0,
  "best_net_worth" REAL NOT NULL DEFAULT 0,
  "win_count" INTEGER NOT NULL DEFAULT 0,
  "win_streak" INTEGER NOT NULL DEFAULT 0,
  "current_streak" INTEGER NOT NULL DEFAULT 0,
  "games_played_today" INTEGER NOT NULL DEFAULT 0,
  "last_played_date" TEXT,
  "selected_theme" TEXT,
  "selected_duration" INTEGER,
  "unlocked_achievements" TEXT,
  "is_admin" INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS "subscriptions" (
  "id" TEXT PRIMARY KEY NOT NULL,
  "user_id" TEXT NOT NULL UNIQUE REFERENCES "profiles"("id") ON DELETE CASCADE,
  "stripe_customer_id" TEXT,
  "stripe_payment_intent_id" TEXT UNIQUE,
  "status" TEXT,
  "plan" TEXT
);
CREATE INDEX IF NOT EXISTS "idx_subscriptions_stripe_customer_id" ON "subscriptions" ("stripe_customer_id");
CREATE INDEX IF NOT EXISTS "idx_subscriptions_user_id" ON "subscriptions" ("user_id");

CREATE TABLE IF NOT EXISTS "webhook_events" (
  "id" TEXT PRIMARY KEY NOT NULL,
  "event_type" TEXT NOT NULL,
  "status" TEXT NOT NULL DEFAULT 'received',
  "payload" TEXT NOT NULL,
  "error" TEXT,
  "processed_at" INTEGER,
  "created_at" INTEGER
);
CREATE INDEX IF NOT EXISTS "idx_webhook_events_event_type" ON "webhook_events" ("event_type");
CREATE INDEX IF NOT EXISTS "idx_webhook_events_status" ON "webhook_events" ("status");
CREATE INDEX IF NOT EXISTS "idx_webhook_events_created_at" ON "webhook_events" ("created_at");

CREATE TABLE IF NOT EXISTS "game_results" (
  "id" TEXT PRIMARY KEY NOT NULL,
  "user_id" TEXT REFERENCES "profiles"("id") ON DELETE CASCADE,
  "username" TEXT,
  "game_id" TEXT NOT NULL,
  "duration" INTEGER NOT NULL,
  "final_net_worth" INTEGER NOT NULL,
  "profit_percent" TEXT NOT NULL,
  "days_survived" INTEGER NOT NULL,
  "outcome" TEXT NOT NULL,
  "created_at" INTEGER
);
CREATE INDEX IF NOT EXISTS "idx_game_results_user_id" ON "game_results" ("user_id");
CREATE INDEX IF NOT EXISTS "idx_game_results_created_at" ON "game_results" ("created_at");
CREATE INDEX IF NOT EXISTS "idx_game_results_username" ON "game_results" ("username");
CREATE UNIQUE INDEX IF NOT EXISTS "idx_game_results_unique_game" ON "game_results" ("username", "game_id");

CREATE TABLE IF NOT EXISTS "trade_logs" (
  "id" INTEGER PRIMARY KEY AUTOINCREMENT,
  "username" TEXT NOT NULL,
  "game_id" TEXT NOT NULL,
  "asset_id" TEXT NOT NULL,
  "asset_name" TEXT NOT NULL,
  "action" TEXT NOT NULL,
  "category" TEXT NOT NULL,
  "quantity" TEXT,
  "price" TEXT,
  "total_value" TEXT,
  "leverage" INTEGER,
  "profit_loss" TEXT,
  "day" INTEGER NOT NULL,
  "created_at" INTEGER
);
CREATE INDEX IF NOT EXISTS "idx_trade_logs_username" ON "trade_logs" ("username");
CREATE INDEX IF NOT EXISTS "idx_trade_logs_game_id" ON "trade_logs" ("game_id");
CREATE INDEX IF NOT EXISTS "idx_trade_logs_asset_id" ON "trade_logs" ("asset_id");
CREATE INDEX IF NOT EXISTS "idx_trade_logs_action" ON "trade_logs" ("action");
CREATE INDEX IF NOT EXISTS "idx_trade_logs_category" ON "trade_logs" ("category");

CREATE TABLE IF NOT EXISTS "game_plays" (
  "id" INTEGER PRIMARY KEY AUTOINCREMENT,
  "user_id" TEXT NOT NULL REFERENCES "profiles"("id") ON DELETE CASCADE,
  "played_at" INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS "idx_game_plays_user_id" ON "game_plays" ("user_id");

CREATE TABLE IF NOT EXISTS "scenarios" (
  "id" TEXT PRIMARY KEY NOT NULL,
  "title" TEXT NOT NULL,
  "description" TEXT,
  "duration" INTEGER NOT NULL,
  "status" TEXT NOT NULL DEFAULT 'draft',
  "days" TEXT NOT NULL DEFAULT '[]',
  "initial_prices" TEXT,
  "created_by" TEXT REFERENCES "profiles"("id"),
  "created_at" INTEGER,
  "updated_at" INTEGER
);
CREATE INDEX IF NOT EXISTS "idx_scenarios_status" ON "scenarios" ("status");

CREATE TABLE IF NOT EXISTS "guest_daily_plays" (
  "id" INTEGER PRIMARY KEY AUTOINCREMENT,
  "ip" TEXT NOT NULL,
  "played_date" TEXT NOT NULL,
  "games_played" INTEGER NOT NULL DEFAULT 1
);
CREATE UNIQUE INDEX IF NOT EXISTS "idx_guest_daily_plays_ip_date" ON "guest_daily_plays" ("ip", "played_date");
CREATE INDEX IF NOT EXISTS "idx_guest_daily_plays_date" ON "guest_daily_plays" ("played_date");

CREATE TABLE IF NOT EXISTS "rooms" (
  "id" TEXT PRIMARY KEY NOT NULL,
  "code" TEXT NOT NULL UNIQUE,
  "host_id" TEXT NOT NULL REFERENCES "profiles"("id") ON DELETE CASCADE,
  "status" TEXT NOT NULL DEFAULT 'lobby',
  "scenario_data" TEXT,
  "game_duration" INTEGER NOT NULL DEFAULT 30,
  "max_players" INTEGER NOT NULL DEFAULT 8,
  "created_at" INTEGER,
  "started_at" INTEGER,
  "finished_at" INTEGER
);
CREATE INDEX IF NOT EXISTS "idx_rooms_code" ON "rooms" ("code");
CREATE INDEX IF NOT EXISTS "idx_rooms_status" ON "rooms" ("status");
CREATE INDEX IF NOT EXISTS "idx_rooms_host_id" ON "rooms" ("host_id");

CREATE TABLE IF NOT EXISTS "room_players" (
  "id" TEXT PRIMARY KEY NOT NULL,
  "room_id" TEXT NOT NULL REFERENCES "rooms"("id") ON DELETE CASCADE,
  "user_id" TEXT NOT NULL REFERENCES "profiles"("id") ON DELETE CASCADE,
  "username" TEXT NOT NULL,
  "is_host" INTEGER NOT NULL DEFAULT 0,
  "is_ready" INTEGER NOT NULL DEFAULT 0,
  "current_day" INTEGER NOT NULL DEFAULT 0,
  "current_net_worth" INTEGER NOT NULL DEFAULT 50000,
  "status" TEXT NOT NULL DEFAULT 'joined',
  "joined_at" INTEGER
);
CREATE UNIQUE INDEX IF NOT EXISTS "idx_room_players_unique" ON "room_players" ("room_id", "user_id");
CREATE INDEX IF NOT EXISTS "idx_room_players_room_id" ON "room_players" ("room_id");

CREATE TABLE IF NOT EXISTS "room_results" (
  "id" TEXT PRIMARY KEY NOT NULL,
  "room_id" TEXT NOT NULL REFERENCES "rooms"("id") ON DELETE CASCADE,
  "user_id" TEXT NOT NULL REFERENCES "profiles"("id") ON DELETE CASCADE,
  "username" TEXT NOT NULL,
  "final_net_worth" INTEGER NOT NULL,
  "profit_percent" TEXT NOT NULL,
  "days_survived" INTEGER NOT NULL,
  "outcome" TEXT NOT NULL,
  "rank" INTEGER,
  "created_at" INTEGER
);
CREATE UNIQUE INDEX IF NOT EXISTS "idx_room_results_unique" ON "room_results" ("room_id", "user_id");
CREATE INDEX IF NOT EXISTS "idx_room_results_room_id" ON "room_results" ("room_id");
