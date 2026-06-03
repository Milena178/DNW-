ALTER TABLE "character_basic_stats" ADD COLUMN "toughness_points" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "character_basic_stats" DROP COLUMN "toughness_pints";