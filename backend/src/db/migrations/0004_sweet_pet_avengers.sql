ALTER TABLE "characters" DROP CONSTRAINT "characters_campaigns_campaigns_id_fk";
--> statement-breakpoint
ALTER TABLE "characters" ALTER COLUMN "languages" SET DEFAULT '{"common"}';--> statement-breakpoint
ALTER TABLE "characters" ALTER COLUMN "languages" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "characters" ALTER COLUMN "birth_date" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "characters_to_campaigns" ADD CONSTRAINT "characters_to_campaigns_character_id_campaign_id_pk" PRIMARY KEY("character_id","campaign_id");--> statement-breakpoint
ALTER TABLE "characters" DROP COLUMN "campaigns";