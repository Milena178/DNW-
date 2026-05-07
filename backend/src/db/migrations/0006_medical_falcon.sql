CREATE TABLE "ability_requirements" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "ability_requirements_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"condition_type" "abilityConditionType" NOT NULL,
	"min_level" integer,
	"required_talent" varchar,
	"required_ability" varchar,
	"required_score" integer,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp
);
--> statement-breakpoint
ALTER TABLE "abilityRequirements" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
DROP TABLE "abilityRequirements" CASCADE;--> statement-breakpoint
ALTER TABLE "abilities" RENAME COLUMN "parentAbility" TO "parent_ability";--> statement-breakpoint
ALTER TABLE "abilities" DROP CONSTRAINT "abilities_requirement_abilityRequirements_id_fk";
--> statement-breakpoint
ALTER TABLE "characters" ALTER COLUMN "birth_date" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "characters" ALTER COLUMN "age_strength" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "abilities" ADD CONSTRAINT "abilities_requirement_ability_requirements_id_fk" FOREIGN KEY ("requirement") REFERENCES "public"."ability_requirements"("id") ON DELETE no action ON UPDATE no action;