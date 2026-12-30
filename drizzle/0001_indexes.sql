CREATE INDEX IF NOT EXISTS "idx_game_results_dur_score_user" ON "game_results" ("duration", "final_net_worth" DESC, "username");
CREATE INDEX IF NOT EXISTS "idx_game_results_dur_created_score_user" ON "game_results" ("duration", "created_at", "final_net_worth" DESC, "username");
CREATE INDEX IF NOT EXISTS "idx_scenarios_status_duration" ON "scenarios" ("status", "duration");
CREATE INDEX IF NOT EXISTS "idx_scenarios_status_updated" ON "scenarios" ("status", "updated_at" DESC);
CREATE INDEX IF NOT EXISTS "idx_trade_logs_created_at" ON "trade_logs" ("created_at" DESC);
