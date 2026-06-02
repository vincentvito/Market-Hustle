-- Enable RLS on all public tables exposed through Supabase/PostgREST.
-- Server routes use the direct database connection/service role where needed;
-- browser clients should only get the policies explicitly defined below.

ALTER TABLE IF EXISTS public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.game_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.scenarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.room_players ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.room_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.game_plays ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.trade_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.webhook_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.guest_daily_plays ENABLE ROW LEVEL SECURITY;

-- Profiles: users can manage only their own profile row.
DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON public.profiles;

CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON public.profiles
  FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Subscriptions: clients can read only their own subscription state.
DROP POLICY IF EXISTS "Users can view own subscription" ON public.subscriptions;
DROP POLICY IF EXISTS "Users can view own subscriptions" ON public.subscriptions;

CREATE POLICY "Users can view own subscriptions" ON public.subscriptions
  FOR SELECT
  USING (auth.uid() = user_id);

-- Game results: authenticated users can access their own rows.
-- Anonymous leaderboard writes/reads happen through server API routes.
DROP POLICY IF EXISTS "Users can view own game results" ON public.game_results;
DROP POLICY IF EXISTS "Users can insert own game results" ON public.game_results;

CREATE POLICY "Users can view own game results" ON public.game_results
  FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own game results" ON public.game_results
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Scenarios: published scenarios are public; management stays admin-only.
DROP POLICY IF EXISTS "Anyone can read published scenarios" ON public.scenarios;
DROP POLICY IF EXISTS "Admins can manage scenarios" ON public.scenarios;

CREATE POLICY "Anyone can read published scenarios" ON public.scenarios
  FOR SELECT
  USING (status = 'published');

CREATE POLICY "Admins can manage scenarios" ON public.scenarios
  FOR ALL
  USING (
    EXISTS (
      SELECT 1
      FROM public.profiles
      WHERE profiles.id = auth.uid()
        AND profiles.is_admin = true
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM public.profiles
      WHERE profiles.id = auth.uid()
        AND profiles.is_admin = true
    )
  );

-- Authenticated play tracking can only be created/viewed by the owning user.
DROP POLICY IF EXISTS "Users can view own game plays" ON public.game_plays;
DROP POLICY IF EXISTS "Users can insert own game plays" ON public.game_plays;

CREATE POLICY "Users can view own game plays" ON public.game_plays
  FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own game plays" ON public.game_plays
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);
