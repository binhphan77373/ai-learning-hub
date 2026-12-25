-- The Function authorizes access and seals a separate Realtime query for each owner.
-- Neon Realtime does not support RLS on subscribed tables.
CREATE TABLE IF NOT EXISTS public.study_files (
  id uuid PRIMARY KEY,
  owner_id text NOT NULL,
  filename text NOT NULL CHECK (char_length(filename) BETWEEN 1 AND 160),
  byte_size integer NOT NULL CHECK (byte_size BETWEEN 1 AND 4194304),
  created_at timestamptz NOT NULL DEFAULT now(),
  slot smallint NOT NULL CHECK (slot BETWEEN 1 AND 20),
  UNIQUE (owner_id, slot)
);
REVOKE ALL ON public.study_files FROM PUBLIC;
