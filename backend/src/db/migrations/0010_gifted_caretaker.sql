ALTER TABLE "characters" ALTER COLUMN "birth_date" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "initial_race_stats" ADD COLUMN "modifier" json DEFAULT '{"20":11}'::json NOT NULL;