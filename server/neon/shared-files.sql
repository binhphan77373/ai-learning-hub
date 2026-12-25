-- The master record of the public library. After each change the Function writes these rows to index.json
-- in the shared-files bucket, and visitors read only that list.
CREATE TABLE IF NOT EXISTS public.shared_files (
  id text PRIMARY KEY CHECK (id ~ '^[0-9a-f]{64}$'),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 140),
  note text NOT NULL CHECK (char_length(note) <= 400),
  track text NOT NULL CHECK (track ~ '^[a-z]{0,20}$'),
  extension text NOT NULL CHECK (extension IN ('pdf', 'txt', 'md')),
  size integer NOT NULL CHECK (size BETWEEN 1 AND 10485760),
  uploaded_at timestamptz NOT NULL
);
-- An entry is either a file, with its type and size, or a link to another site.
ALTER TABLE public.shared_files
  ALTER COLUMN extension DROP NOT NULL,
  ALTER COLUMN size DROP NOT NULL,
  ADD COLUMN IF NOT EXISTS url text CHECK (
    char_length(url) <= 1000 AND num_nonnulls(url, extension) = 1 AND num_nonnulls(url, size) = 1
  );
REVOKE ALL ON public.shared_files FROM PUBLIC;
