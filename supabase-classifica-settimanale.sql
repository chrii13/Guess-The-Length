-- Classifica della settimana
-- Esegui questo script una volta nel SQL Editor del progetto Supabase.
--
-- Le partite (game_sessions) restano private: ognuno vede solo le proprie.
-- Questa funzione restituisce soltanto nome utente e miglior punteggio della settimana,
-- gli stessi dati già pubblici nella classifica di sempre.
-- La settimana parte dal lunedì alle 00:00, ora italiana.

CREATE OR REPLACE FUNCTION public.weekly_leaderboard(max_rows INTEGER DEFAULT 20)
RETURNS TABLE (user_id UUID, username TEXT, best_score NUMERIC)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT gs.user_id, COALESCE(p.username, 'Utente') AS username, MIN(gs.score) AS best_score
  FROM game_sessions gs
  LEFT JOIN profiles p ON p.id = gs.user_id
  WHERE gs.created_at >= (date_trunc('week', NOW() AT TIME ZONE 'Europe/Rome') AT TIME ZONE 'Europe/Rome')
  GROUP BY gs.user_id, p.username
  ORDER BY MIN(gs.score) ASC
  LIMIT LEAST(GREATEST(max_rows, 1), 100);
$$;

REVOKE ALL ON FUNCTION public.weekly_leaderboard(INTEGER) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.weekly_leaderboard(INTEGER) TO anon, authenticated;
