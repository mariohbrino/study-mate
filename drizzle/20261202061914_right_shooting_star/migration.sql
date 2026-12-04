
-- Add course_id as nullable first so existing assignments can be migrated.
ALTER TABLE "assignments"
ADD COLUMN "course_id" uuid;

--> statement-breakpoint

-- Stop if an existing course name cannot fit in the courses.name column.
DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM "assignments"
    WHERE length("course") > 120
  ) THEN
    RAISE EXCEPTION
      'An assignment course name exceeds the 120-character courses.name limit.';
  END IF;
END $$;

--> statement-breakpoint

-- Create course records for existing assignment course names.
INSERT INTO "courses" ("student_id", "name")
SELECT DISTINCT "student_id", "course"
FROM "assignments"
ON CONFLICT ("name", "student_id") DO NOTHING;

--> statement-breakpoint

-- Link each assignment to its matching course.
UPDATE "assignments" AS a
SET "course_id" = c."id"
FROM "courses" AS c
WHERE c."student_id" = a."student_id"
  AND c."name" = a."course";

--> statement-breakpoint

-- Require every assignment to have a course.
ALTER TABLE "assignments"
ALTER COLUMN "course_id" SET NOT NULL;

--> statement-breakpoint

-- Remove the old text-based course column.
ALTER TABLE "assignments"
DROP COLUMN "course";

--> statement-breakpoint

-- Add the course foreign key.
ALTER TABLE "assignments"
ADD CONSTRAINT "assignments_course_id_fkey"
FOREIGN KEY ("course_id")
REFERENCES "courses"("id")
ON DELETE RESTRICT
ON UPDATE RESTRICT;
