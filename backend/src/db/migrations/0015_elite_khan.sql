ALTER TABLE "character_abilities" DROP CONSTRAINT "character_abilities_character_id_characters_id_fk";
--> statement-breakpoint
ALTER TABLE "character_basic_stats" DROP CONSTRAINT "character_basic_stats_character_id_characters_id_fk";
--> statement-breakpoint
ALTER TABLE "characters_to_campaigns" DROP CONSTRAINT "characters_to_campaigns_character_id_characters_id_fk";
--> statement-breakpoint
ALTER TABLE "characters_to_campaigns" DROP CONSTRAINT "characters_to_campaigns_campaign_id_campaigns_id_fk";
--> statement-breakpoint
ALTER TABLE "character_abilities" ADD CONSTRAINT "character_abilities_character_id_characters_id_fk" FOREIGN KEY ("character_id") REFERENCES "public"."characters"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "character_basic_stats" ADD CONSTRAINT "character_basic_stats_character_id_characters_id_fk" FOREIGN KEY ("character_id") REFERENCES "public"."characters"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "characters_to_campaigns" ADD CONSTRAINT "characters_to_campaigns_character_id_characters_id_fk" FOREIGN KEY ("character_id") REFERENCES "public"."characters"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "characters_to_campaigns" ADD CONSTRAINT "characters_to_campaigns_campaign_id_campaigns_id_fk" FOREIGN KEY ("campaign_id") REFERENCES "public"."campaigns"("id") ON DELETE cascade ON UPDATE no action;