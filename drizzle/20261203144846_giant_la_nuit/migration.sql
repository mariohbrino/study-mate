UPDATE "study_sessions"
SET "subject" = 'General'
WHERE "subject" IS NULL OR btrim("subject") = '';
--> statement-breakpoint
ALTER TABLE "study_sessions" ADD COLUMN "status" varchar(255) DEFAULT 'pending' NOT NULL;
--> statement-breakpoint
ALTER TABLE "study_sessions" ALTER COLUMN "subject" SET NOT NULL;
--> statement-breakpoint
ALTER TABLE "study_sessions" ADD CONSTRAINT "study_sessions_status_check" CHECK ("status" IN ('pending', 'in_progress', 'completed'));
