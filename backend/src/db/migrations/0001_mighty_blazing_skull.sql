ALTER TABLE "characters" DROP CONSTRAINT "characters_campaigns_campaigns_id_fk";
--> statement-breakpoint
ALTER TABLE "campaigns" ALTER COLUMN "id" SET DATA TYPE serial;--> statement-breakpoint
ALTER TABLE "campaigns" ALTER COLUMN "id" DROP IDENTITY;--> statement-breakpoint
ALTER TABLE "campaigns" ALTER COLUMN "updated_at" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "characters" ALTER COLUMN "id" SET DATA TYPE serial;--> statement-breakpoint
ALTER TABLE "characters" ALTER COLUMN "id" DROP IDENTITY;--> statement-breakpoint
ALTER TABLE "characters" ALTER COLUMN "updated_at" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "characters" ADD CONSTRAINT "characters_campaigns_campaigns_id_fk" FOREIGN KEY ("campaigns") REFERENCES "public"."campaigns"("id") ON DELETE cascade ON UPDATE no action;