ALTER TABLE "characters" ALTER COLUMN "languages" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "characters" ALTER COLUMN "languages" SET DEFAULT '{"common"}'::text;--> statement-breakpoint
DROP TYPE "public"."language";--> statement-breakpoint
CREATE TYPE "public"."language" AS ENUM('common', 'elvish', 'dwarvish', 'old_dwarvish', 'orc', 'goblin', 'gnomish', 'giant', 'halfling', 'draconic', 'infernal');--> statement-breakpoint
ALTER TABLE "characters" ALTER COLUMN "languages" SET DEFAULT '{"common"}'::"public"."language"[];--> statement-breakpoint
ALTER TABLE "characters" ALTER COLUMN "languages" SET DATA TYPE "public"."language"[] USING "languages"::"public"."language"[];--> statement-breakpoint
ALTER TABLE "characters" ADD COLUMN "user_id" text NOT NULL;--> statement-breakpoint
ALTER TABLE "characters" ADD CONSTRAINT "characters_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "characters" DROP COLUMN "player";