-- Distinguish a full run ending at or below zero from early bankruptcy.
ALTER TABLE public.game_results
  DROP CONSTRAINT IF EXISTS game_results_outcome_check,
  ADD CONSTRAINT game_results_outcome_check CHECK (
    outcome IN ('win', 'break_even', 'in_debt', 'bankrupt', 'imprisoned',
                'deceased', 'short_squeezed', 'margin_called')
  );
