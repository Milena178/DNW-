CREATE TABLE "characters_to_campaigns" (
	"character_id" integer NOT NULL,
	"campaign_id" integer NOT NULL
);
--> statement-breakpoint
ALTER TABLE "campaigns" ALTER COLUMN "updated_at" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "characters" ALTER COLUMN "updated_at" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "characters_to_campaigns" ADD CONSTRAINT "characters_to_campaigns_character_id_characters_id_fk" FOREIGN KEY ("character_id") REFERENCES "public"."characters"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "characters_to_campaigns" ADD CONSTRAINT "characters_to_campaigns_campaign_id_campaigns_id_fk" FOREIGN KEY ("campaign_id") REFERENCES "public"."campaigns"("id") ON DELETE no action ON UPDATE no action;