CREATE TYPE "public"."abilityConditionType" AS ENUM('talent', 'level', 'abilityScore');--> statement-breakpoint
CREATE TYPE "public"."abilityType" AS ENUM('standard', 'extra', 'main');--> statement-breakpoint
CREATE TYPE "public"."mainAbilities" AS ENUM('willpower', 'charisma', 'strength', 'resistance', 'ballistic skills', 'combat skills', 'spell casting');--> statement-breakpoint
CREATE TABLE "abilities" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "abilities_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar NOT NULL,
	"description" varchar,
	"parentAbility" "mainAbilities",
	"ability_type" "abilityType" DEFAULT 'standard' NOT NULL,
	"requirement" integer,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp,
	CONSTRAINT "abilities_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "abilityRequirements" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "abilityRequirements_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"condition_type" "abilityConditionType" NOT NULL,
	"min_level" integer,
	"required_talent" varchar,
	"required_ability" varchar,
	"required_score" integer,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp
);
--> statement-breakpoint
CREATE TABLE "character_abilities" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "character_abilities_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"character_id" integer NOT NULL,
	"ability_id" integer NOT NULL,
	"initial_value" integer DEFAULT 0 NOT NULL,
	"increment" integer DEFAULT 0 NOT NULL,
	"temporary_modifier" integer DEFAULT 0 NOT NULL,
	"total_value" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp
);
--> statement-breakpoint
ALTER TABLE "abilities" ADD CONSTRAINT "abilities_requirement_abilityRequirements_id_fk" FOREIGN KEY ("requirement") REFERENCES "public"."abilityRequirements"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "character_abilities" ADD CONSTRAINT "character_abilities_character_id_characters_id_fk" FOREIGN KEY ("character_id") REFERENCES "public"."characters"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "character_abilities" ADD CONSTRAINT "character_abilities_ability_id_abilities_id_fk" FOREIGN KEY ("ability_id") REFERENCES "public"."abilities"("id") ON DELETE no action ON UPDATE no action;