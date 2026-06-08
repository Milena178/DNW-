CREATE TYPE "public"."auditActionType" AS ENUM('CHARACTER_CREATED', 'CHARACTER_DELETED', 'ABILITY_CHANGED', 'BASIC_STAT_CHANGED');--> statement-breakpoint
CREATE TYPE "public"."auditEntityType" AS ENUM('CHARACTER', 'ABILITY', 'BASIC_STAT');--> statement-breakpoint
CREATE TABLE "audit_logs" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "audit_logs_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"user_id" text NOT NULL,
	"character_id" integer,
	"camapign_id" integer,
	"action_type" "auditActionType" NOT NULL,
	"entity_type" "auditEntityType" NOT NULL,
	"entity_id" integer,
	"changes" jsonb,
	"description" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp
);
--> statement-breakpoint
ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_character_id_characters_id_fk" FOREIGN KEY ("character_id") REFERENCES "public"."characters"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_camapign_id_campaigns_id_fk" FOREIGN KEY ("camapign_id") REFERENCES "public"."campaigns"("id") ON DELETE no action ON UPDATE no action;