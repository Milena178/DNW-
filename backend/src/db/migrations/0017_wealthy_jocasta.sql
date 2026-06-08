ALTER TABLE "audit_logs" DROP CONSTRAINT "audit_logs_camapign_id_campaigns_id_fk";
--> statement-breakpoint
ALTER TABLE "audit_logs" ADD COLUMN "campaign_id" integer;--> statement-breakpoint
ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_campaign_id_campaigns_id_fk" FOREIGN KEY ("campaign_id") REFERENCES "public"."campaigns"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "audit_logs" DROP COLUMN "camapign_id";