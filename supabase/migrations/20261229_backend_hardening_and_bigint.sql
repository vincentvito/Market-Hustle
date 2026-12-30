-- 1. Prevent client-side privilege escalation (tier='pro', is_admin=true) via PostgREST on public.profiles.
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;

REVOKE INSERT, UPDATE, DELETE ON TABLE public.profiles FROM anon, authenticated;

CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = id);

-- 2. Optimize RLS policies with (select auth.uid()) initplan & eliminate multiple permissive SELECT policies on scenarios.
DROP POLICY IF EXISTS "Users can view own subscriptions" ON public.subscriptions;
CREATE POLICY "Users can view own subscriptions" ON public.subscriptions
  FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can view own game results" ON public.game_results;
DROP POLICY IF EXISTS "Users can insert own game results" ON public.game_results;
CREATE POLICY "Users can view own game results" ON public.game_results
  FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);
CREATE POLICY "Users can insert own game results" ON public.game_results
  FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "Users can view own game plays" ON public.game_plays;
DROP POLICY IF EXISTS "Users can insert own game plays" ON public.game_plays;
CREATE POLICY "Users can view own game plays" ON public.game_plays
  FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);
CREATE POLICY "Users can insert own game plays" ON public.game_plays
  FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "Authenticated users can insert own scores" ON public.leaderboard_entries;
CREATE POLICY "Authenticated users can insert own scores" ON public.leaderboard_entries
  FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "Anyone can read published scenarios" ON public.scenarios;
DROP POLICY IF EXISTS "Admins can manage scenarios" ON public.scenarios;

CREATE POLICY "Read published or admin scenarios" ON public.scenarios
  FOR SELECT
  USING (
    status = 'published'
    OR EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = (select auth.uid())
        AND profiles.is_admin = true
    )
  );

CREATE POLICY "Admins can insert scenarios" ON public.scenarios
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = (select auth.uid())
        AND profiles.is_admin = true
    )
  );

CREATE POLICY "Admins can update scenarios" ON public.scenarios
  FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = (select auth.uid())
        AND profiles.is_admin = true
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = (select auth.uid())
        AND profiles.is_admin = true
    )
  );

CREATE POLICY "Admins can delete scenarios" ON public.scenarios
  FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = (select auth.uid())
        AND profiles.is_admin = true
    )
  );

-- 3. Harden trigger functions (search_path + revoke public RPC execution).
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, tier)
  VALUES (new.id, 'free')
  ON CONFLICT (id) DO NOTHING;
  RETURN new;
END;
$$;

CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.update_updated_at() FROM PUBLIC, anon, authenticated;

-- 4. Apply missing game_results outcome check values ('break_even', 'in_debt').
ALTER TABLE public.game_results
  DROP CONSTRAINT IF EXISTS game_results_outcome_check,
  ADD CONSTRAINT game_results_outcome_check CHECK (
    outcome IN ('win', 'break_even', 'in_debt', 'bankrupt', 'imprisoned',
                'deceased', 'short_squeezed', 'margin_called')
  );

-- 5. Widen net worth columns from 32-bit integer to 64-bit bigint (live scores already exceed $1.25B).
ALTER TABLE public.game_results
  ALTER COLUMN final_net_worth TYPE bigint;

ALTER TABLE public.room_players
  ALTER COLUMN current_net_worth TYPE bigint;

ALTER TABLE public.room_results
  ALTER COLUMN final_net_worth TYPE bigint;

-- 6. Add missing foreign-key & Stripe lookup indexes.
CREATE INDEX IF NOT EXISTS idx_subscriptions_stripe_customer_id ON public.subscriptions (stripe_customer_id);
CREATE INDEX IF NOT EXISTS idx_room_players_user_id ON public.room_players (user_id);
CREATE INDEX IF NOT EXISTS idx_room_results_user_id ON public.room_results (user_id);
CREATE INDEX IF NOT EXISTS idx_scenarios_created_by ON public.scenarios (created_by);
CREATE INDEX IF NOT EXISTS idx_leaderboard_entries_user_id ON public.leaderboard_entries (user_id);
