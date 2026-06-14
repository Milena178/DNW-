CREATE TABLE "range_weapons" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "range_weapons_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar NOT NULL,
	"rarity" "rarity" DEFAULT 'common' NOT NULL,
	"base_weapon" integer NOT NULL,
	"material_id" integer NOT NULL,
	"inventory_space" integer DEFAULT 1 NOT NULL,
	"price" varchar DEFAULT '0' NOT NULL,
	"description" text NOT NULL,
	"damage" varchar NOT NULL,
	"magical_damage" varchar,
	"range" integer,
	"weapon_effects" text,
	"tpk" numeric(2, 1) NOT NULL,
	"crafting_challenge" integer NOT NULL,
	"crafting_challenge_with_finese" integer NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp,
	CONSTRAINT "range_weapons_name_unique" UNIQUE("name")
);
--> statement-breakpoint
ALTER TABLE "range_weapons" ADD CONSTRAINT "range_weapons_base_weapon_weapons_id_fk" FOREIGN KEY ("base_weapon") REFERENCES "public"."weapons"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "range_weapons" ADD CONSTRAINT "range_weapons_material_id_materials_id_fk" FOREIGN KEY ("material_id") REFERENCES "public"."materials"("id") ON DELETE cascade ON UPDATE no action;