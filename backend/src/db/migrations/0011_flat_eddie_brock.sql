ALTER TYPE "public"."race" ADD VALUE 'demon lord';--> statement-breakpoint
ALTER TYPE "public"."race" ADD VALUE 'undead';--> statement-breakpoint
ALTER TYPE "public"."race" ADD VALUE 'ghost';--> statement-breakpoint
ALTER TYPE "public"."race" ADD VALUE 'gnome';--> statement-breakpoint
ALTER TYPE "public"."race" ADD VALUE 'devil';--> statement-breakpoint
ALTER TYPE "public"."race" ADD VALUE 'fairy';--> statement-breakpoint
ALTER TYPE "public"."race" ADD VALUE 'wereanimal';--> statement-breakpoint
ALTER TYPE "public"."race" ADD VALUE 'vampire';--> statement-breakpoint
ALTER TYPE "public"."race" ADD VALUE 'angel';--> statement-breakpoint
CREATE TABLE "initial_race_stats" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "initial_race_stats_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"race" "race" NOT NULL,
	"is_playable" boolean DEFAULT false NOT NULL,
	"social_status" integer NOT NULL,
	"movement" integer NOT NULL,
	"height" integer NOT NULL,
	"has_max_age" boolean DEFAULT true NOT NULL,
	"max_age" integer,
	"rerolls" integer DEFAULT 0 NOT NULL,
	"modifier" json DEFAULT '{"20":11}'::json NOT NULL,
	"destiny_points" integer DEFAULT 0 NOT NULL,
	"toughness_points" integer DEFAULT 0 NOT NULL,
	"points_for_main_abilities" integer,
	"points_for_sub_abilities" integer,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp,
	CONSTRAINT "initial_race_stats_race_unique" UNIQUE("race")
);
--> statement-breakpoint
CREATE TABLE "initial_race_talents" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "initial_race_talents_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"race" "race" NOT NULL,
	"first_talent" varchar,
	"first_talent_level" integer,
	"second_talent" varchar,
	"second_talent_level" integer,
	"talent_points" integer,
	"has_evolution" boolean DEFAULT false NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp,
	CONSTRAINT "initial_race_talents_race_unique" UNIQUE("race")
);
--> statement-breakpoint
CREATE TABLE "race_evolutions" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "race_evolutions_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"evolution_level" integer NOT NULL,
	"evolution_race" varchar NOT NULL,
	"first_talent" varchar,
	"second_talent" varchar,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp
);
