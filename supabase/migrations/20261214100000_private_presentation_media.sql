BEGIN;
INSERT INTO storage.buckets (id, name, public, file_size_limit)
VALUES ('presentation-media', 'presentation-media', false, 5242880)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Presentation media owners can upload"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (
  bucket_id = 'presentation-media'
  AND (storage.foldername(name))[1] = (SELECT auth.uid()::text)
  AND (storage.foldername(name))[2] IS NOT NULL
);

CREATE POLICY "Presentation media owners can sign and read"
ON storage.objects FOR SELECT TO authenticated
USING (
  bucket_id = 'presentation-media'
  AND (storage.foldername(name))[1] = (SELECT auth.uid()::text)
);

CREATE POLICY "Presentation media owners can remove failed uploads"
ON storage.objects FOR DELETE TO authenticated
USING (
  bucket_id = 'presentation-media'
  AND (storage.foldername(name))[1] = (SELECT auth.uid()::text)
);
COMMIT;
