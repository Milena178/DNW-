CREATE TYPE "public"."language" AS ENUM('common', 'elvish', 'dwarvish', 'old_dwarvish', 'orcish', 'goblin');--> statement-breakpoint
CREATE TYPE "public"."occupation" AS ENUM('none', 'blacksmith', 'tanner', 'magician', 'tailor', 'alchemist', 'cook');--> statement-breakpoint
CREATE TYPE "public"."race" AS ENUM('orc-goblin', 'goblin', 'half-orc', 'orc', 'dryad', 'eulerich', 'halfling', 'human', 'tiefling', 'dragonborn', 'dwarf', 'half-elf', 'high elf', 'wood elf', 'dark elf');--> statement-breakpoint
CREATE TYPE "public"."religion" AS ENUM('none');--> statement-breakpoint
CREATE TYPE "public"."sex" AS ENUM('male', 'female', 'agender');--> statement-breakpoint
CREATE TABLE "campaigns" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "campaigns_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"title" varchar NOT NULL,
	"description" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp
);
--> statement-breakpoint
CREATE TABLE "characters" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "characters_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar(256) NOT NULL,
	"level" integer DEFAULT 1 NOT NULL,
	"player" varchar(256) NOT NULL,
	"campaigns" integer,
	"sex" "sex" NOT NULL,
	"age" integer NOT NULL,
	"relative_age" integer,
	"height" integer,
	"marital_status" text,
	"religion" "religion" DEFAULT 'none' NOT NULL,
	"languages" "language"[] NOT NULL,
	"birth_date" date DEFAULT now() NOT NULL,
	"age_strength" integer DEFAULT 1,
	"race" "race" NOT NULL,
	"occupation" "occupation" DEFAULT 'none' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp
);
--> statement-breakpoint
ALTER TABLE "characters" ADD CONSTRAINT "characters_campaigns_campaigns_id_fk" FOREIGN KEY ("campaigns") REFERENCES "public"."campaigns"("id") ON DELETE no action ON UPDATE no action;