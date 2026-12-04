DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'assignments'
      AND column_name = 'due_date'
  ) THEN
    IF EXISTS (
      SELECT 1
      FROM information_schema.columns
      WHERE table_schema = 'public'
        AND table_name = 'assignments'
        AND column_name = 'due_at'
    ) THEN
      RAISE EXCEPTION
        'Assignments contain both due_date and due_at; resolve the duplicate columns before migrating.';
    END IF;

    ALTER TABLE "assignments"
    RENAME COLUMN "due_date" TO "due_at";
  ELSIF NOT EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'assignments'
      AND column_name = 'due_at'
  ) THEN
    RAISE EXCEPTION
      'Assignments require either due_date or due_at before migrating.';
  END IF;
END $$;
--> statement-breakpoint
ALTER TABLE "assignments"
ALTER COLUMN "due_at" SET DATA TYPE timestamp
USING "due_at"::timestamp;
--> statement-breakpoint
ALTER TABLE "assignments"
ALTER COLUMN "due_at" DROP DEFAULT;
