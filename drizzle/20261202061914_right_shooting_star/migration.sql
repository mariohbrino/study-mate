DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'assignments'
      AND column_name = 'course_id'
  ) THEN
    ALTER TABLE "assignments"
    ADD COLUMN "course_id" uuid;
  END IF;

  IF EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'assignments'
      AND column_name = 'course'
  ) THEN
    IF EXISTS (
      SELECT 1
      FROM "assignments"
      WHERE length("course") > 120
    ) THEN
      RAISE EXCEPTION
        'An assignment course name exceeds the 120-character courses.name limit.';
    END IF;

    INSERT INTO "courses" ("student_id", "name")
    SELECT DISTINCT "student_id", "course"
    FROM "assignments"
    ON CONFLICT ("name", "student_id") DO NOTHING;

    UPDATE "assignments" AS a
    SET "course_id" = c."id"
    FROM "courses" AS c
    WHERE a."course_id" IS NULL
      AND c."student_id" = a."student_id"
      AND c."name" = a."course";

    ALTER TABLE "assignments"
    DROP COLUMN "course";
  END IF;

  IF EXISTS (
    SELECT 1
    FROM "assignments"
    WHERE "course_id" IS NULL
  ) THEN
    RAISE EXCEPTION
      'An assignment could not be linked to a course owned by the same student.';
  END IF;

  ALTER TABLE "assignments"
  ALTER COLUMN "course_id" SET NOT NULL;

  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conrelid = 'public.assignments'::regclass
      AND conname = 'assignments_course_id_fkey'
  ) THEN
    ALTER TABLE "assignments"
    ADD CONSTRAINT "assignments_course_id_fkey"
    FOREIGN KEY ("course_id")
    REFERENCES "courses"("id")
    ON DELETE RESTRICT
    ON UPDATE RESTRICT;
  END IF;
END $$;
