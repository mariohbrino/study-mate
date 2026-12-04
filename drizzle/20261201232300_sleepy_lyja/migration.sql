ALTER TABLE "assignments" RENAME COLUMN "due_at" TO "due_date";--> statement-breakpoint
ALTER TABLE "assignments" ADD COLUMN "course_id" uuid;--> statement-breakpoint
UPDATE "assignments" AS assignment
SET "course_id" = course."id"
FROM "courses" AS course
WHERE course."student_id" = assignment."student_id"
  AND course."name" = assignment."course";--> statement-breakpoint
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM "assignments" WHERE "course_id" IS NULL) THEN
    RAISE EXCEPTION 'Cannot migrate assignments whose course name does not match a course owned by the same student.';
  END IF;
END
$$;--> statement-breakpoint
ALTER TABLE "assignments" ALTER COLUMN "course_id" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "assignments" DROP COLUMN "course";--> statement-breakpoint
ALTER TABLE "assignments" ALTER COLUMN "due_date" DROP DEFAULT;--> statement-breakpoint
ALTER TABLE "assignments" ADD CONSTRAINT "assignments_course_id_fkey" FOREIGN KEY ("course_id") REFERENCES "courses"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;