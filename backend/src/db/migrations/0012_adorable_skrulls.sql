CREATE TYPE "public"."adventureRank" AS ENUM('F', 'E', 'D', 'C', 'B', 'A', 'S', 'S*', 'S**');--> statement-breakpoint
CREATE TYPE "public"."socialStatusRank" AS ENUM('Vogelfreier', 'Ausgestoßener', 'Niederer', 'Schlichter', 'Bewährter', 'Geachteter', 'Hochwürdiger', 'Einflussreicher', 'Erhabener', 'Legendärer', 'Göttlicher');--> statement-breakpoint
ALTER TYPE "public"."sex" ADD VALUE 'non-binary';--> statement-breakpoint
ALTER TYPE "public"."sex" ADD VALUE 'divers';--> statement-breakpoint
CREATE TABLE "character_basic_stats" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "character_basic_stats_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"character_id" integer NOT NULL,
	"toughness_pints" integer DEFAULT 0 NOT NULL,
	"destiny_points" integer DEFAULT 0 NOT NULL,
	"social_status_points" integer DEFAULT 0 NOT NULL,
	"social_status_rank" "socialStatusRank" DEFAULT 'Vogelfreier' NOT NULL,
	"movement" integer DEFAULT 0 NOT NULL,
	"jump_height" integer DEFAULT 0 NOT NULL,
	"jump_width" integer DEFAULT 0 NOT NULL,
	"throwing_distance" integer DEFAULT 0 NOT NULL,
	"initiative_bonus" integer DEFAULT 0 NOT NULL,
	"health_total" integer DEFAULT 0 NOT NULL,
	"health_currently" integer DEFAULT 0 NOT NULL,
	"health_temp" integer,
	"mana_total" integer DEFAULT 0 NOT NULL,
	"mana_currently" integer DEFAULT 0 NOT NULL,
	"mana_temp" integer,
	"focus_total" integer DEFAULT 0 NOT NULL,
	"focus_currently" integer DEFAULT 0 NOT NULL,
	"focus_temp" integer,
	"anger_total" integer DEFAULT 0 NOT NULL,
	"anger_currently" integer DEFAULT 0 NOT NULL,
	"anger_temp" integer,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp
);
--> statement-breakpoint
ALTER TABLE "characters" ALTER COLUMN "occupation" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "characters" ALTER COLUMN "occupation" SET DEFAULT 'none'::text;--> statement-breakpoint
DROP TYPE "public"."occupation";--> statement-breakpoint
CREATE TYPE "public"."occupation" AS ENUM('none', 'goldsmith', 'armorsmith', 'weaponsmith', 'tanner', 'magician', 'tailor', 'alchemist', 'cook');--> statement-breakpoint
ALTER TABLE "characters" ALTER COLUMN "occupation" SET DEFAULT 'none'::"public"."occupation";--> statement-breakpoint
ALTER TABLE "characters" ALTER COLUMN "occupation" SET DATA TYPE "public"."occupation" USING "occupation"::"public"."occupation";--> statement-breakpoint
ALTER TABLE "characters" ADD COLUMN "adventure_rank" "adventureRank";--> statement-breakpoint
ALTER TABLE "character_basic_stats" ADD CONSTRAINT "character_basic_stats_character_id_characters_id_fk" FOREIGN KEY ("character_id") REFERENCES "public"."characters"("id") ON DELETE no action ON UPDATE no action;