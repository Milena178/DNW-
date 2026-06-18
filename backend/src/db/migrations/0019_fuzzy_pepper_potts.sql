CREATE TYPE "public"."material_occurrance" AS ENUM('terrestrial', 'water', 'underground', 'air');--> statement-breakpoint
CREATE TYPE "public"."materialType" AS ENUM('metal', 'wood', 'crystal', 'magic crystal', 'plant', 'monster loot', 'leather', 'fabric', 'liquid', 'stone', 'food');--> statement-breakpoint
CREATE TYPE "public"."rarity" AS ENUM('common', 'uncommon', 'rare', 'scant', 'exquisite', 'extremely rare', 'sublime', 'epic', 'legendary', 'mythical');--> statement-breakpoint
CREATE TYPE "public"."temperature" AS ENUM('cold', 'moderate', 'warm');--> statement-breakpoint
CREATE TABLE "materials" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "materials_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar NOT NULL,
	"type" "materialType" NOT NULL,
	"rarity" "rarity" DEFAULT 'common' NOT NULL,
	"is_magic" boolean DEFAULT false NOT NULL,
	"price" varchar DEFAULT '0' NOT NULL,
	"inventory_space" integer DEFAULT 0 NOT NULL,
	"occurrance_type" "material_occurrance"[] NOT NULL,
	"occurrance_temperature" "temperature"[] NOT NULL,
	"occurrance_locations" varchar DEFAULT 'Überall' NOT NULL,
	"weapon_strength_melee" numeric(4, 3),
	"weapon_effect_melee" text,
	"weapon_strength_range" numeric(4, 3),
	"weapon_effect_range" text,
	"defence_strength" numeric(4, 3),
	"magic_defence_strength" numeric(4, 3),
	"general_strength" integer,
	"armor_effect" text,
	"shield_effect" text,
	"description" text NOT NULL,
	"image_link" varchar,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp,
	CONSTRAINT "materials_name_unique" UNIQUE("name")
);
