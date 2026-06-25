CREATE TYPE "public"."abilityConditionType" AS ENUM('talent', 'level', 'abilityScore');--> statement-breakpoint
CREATE TYPE "public"."abilityType" AS ENUM('standard', 'extra', 'main');--> statement-breakpoint
CREATE TYPE "public"."adventureRank" AS ENUM('F', 'E', 'D', 'C', 'B', 'A', 'S', 'S*', 'S**');--> statement-breakpoint
CREATE TYPE "public"."auditActionType" AS ENUM('CHARACTER_CREATED', 'CHARACTER_DELETED', 'ABILITY_CHANGED', 'BASIC_STAT_CHANGED');--> statement-breakpoint
CREATE TYPE "public"."auditEntityType" AS ENUM('CHARACTER', 'ABILITY', 'BASIC_STAT');--> statement-breakpoint
CREATE TYPE "public"."base_weapon_type" AS ENUM('meele', 'range', 'magic');--> statement-breakpoint
CREATE TYPE "public"."campaignRole" AS ENUM('player', 'dm');--> statement-breakpoint
CREATE TYPE "public"."language" AS ENUM('common', 'elvish', 'dwarvish', 'old_dwarvish', 'orc', 'goblin', 'gnomish', 'giant', 'halfling', 'draconic', 'infernal');--> statement-breakpoint
CREATE TYPE "public"."mainAbilities" AS ENUM('willpower', 'intelligence', 'charisma', 'initiative', 'dexterity', 'strength', 'resistance', 'agility', 'ballistic skills', 'combat skills', 'spell casting');--> statement-breakpoint
CREATE TYPE "public"."materialType" AS ENUM('metal', 'wood', 'crystal', 'magic crystal', 'plant', 'monster loot', 'leather', 'fabric', 'liquid', 'stone', 'food');--> statement-breakpoint
CREATE TYPE "public"."material_occurrance" AS ENUM('terrestrial', 'water', 'underground', 'air');--> statement-breakpoint
CREATE TYPE "public"."occupation" AS ENUM('none', 'goldsmith', 'armorsmith', 'weaponsmith', 'tanner', 'magician', 'tailor', 'alchemist', 'cook');--> statement-breakpoint
CREATE TYPE "public"."race" AS ENUM('orc-goblin', 'goblin', 'half-orc', 'orc', 'dryad', 'eulerich', 'halfling', 'human', 'tiefling', 'dragonborn', 'dwarf', 'half-elf', 'high elf', 'wood elf', 'dark elf', 'demon lord', 'undead', 'ghost', 'gnome', 'devil', 'fairy', 'wereanimal', 'vampire', 'angel');--> statement-breakpoint
CREATE TYPE "public"."rarity" AS ENUM('common', 'uncommon', 'rare', 'scant', 'exquisite', 'extremely rare', 'sublime', 'epic', 'legendary', 'mythical');--> statement-breakpoint
CREATE TYPE "public"."religion" AS ENUM('none');--> statement-breakpoint
CREATE TYPE "public"."sex" AS ENUM('male', 'female', 'agender', 'non-binary', 'divers');--> statement-breakpoint
CREATE TYPE "public"."socialStatusRank" AS ENUM('Vogelfreier', 'Ausgestoßener', 'Niederer', 'Schlichter', 'Bewährter', 'Geachteter', 'Hochwürdiger', 'Einflussreicher', 'Erhabener', 'Legendärer', 'Göttlicher');--> statement-breakpoint
CREATE TYPE "public"."temperature" AS ENUM('cold', 'moderate', 'warm');--> statement-breakpoint
CREATE TYPE "public"."weapon_handling_enum" AS ENUM('single', 'dual');--> statement-breakpoint
CREATE TABLE "abilities" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "abilities_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar NOT NULL,
	"description" varchar,
	"parent_ability" "mainAbilities",
	"ability_type" "abilityType" DEFAULT 'standard' NOT NULL,
	"requirement" integer,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp,
	CONSTRAINT "abilities_name_unique" UNIQUE("name")
);
--> statement-breakpoint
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
CREATE TABLE "audit_logs" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "audit_logs_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"user_id" text NOT NULL,
	"character_id" integer,
	"campaign_id" integer,
	"action_type" "auditActionType" NOT NULL,
	"entity_type" "auditEntityType" NOT NULL,
	"entity_id" integer,
	"changes" jsonb,
	"description" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp
);
--> statement-breakpoint
CREATE TABLE "account" (
	"id" text PRIMARY KEY NOT NULL,
	"account_id" text NOT NULL,
	"provider_id" text NOT NULL,
	"user_id" text NOT NULL,
	"access_token" text,
	"refresh_token" text,
	"id_token" text,
	"access_token_expires_at" timestamp,
	"refresh_token_expires_at" timestamp,
	"scope" text,
	"password" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp NOT NULL
);
--> statement-breakpoint
CREATE TABLE "session" (
	"id" text PRIMARY KEY NOT NULL,
	"expires_at" timestamp NOT NULL,
	"token" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp NOT NULL,
	"ip_address" text,
	"user_agent" text,
	"user_id" text NOT NULL,
	"impersonated_by" text,
	CONSTRAINT "session_token_unique" UNIQUE("token")
);
--> statement-breakpoint
CREATE TABLE "user" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"email_verified" boolean DEFAULT false NOT NULL,
	"image" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	"role" text,
	"banned" boolean DEFAULT false,
	"ban_reason" text,
	"ban_expires" timestamp,
	CONSTRAINT "user_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "verification" (
	"id" text PRIMARY KEY NOT NULL,
	"identifier" text NOT NULL,
	"value" text NOT NULL,
	"expires_at" timestamp NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "campaigns" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "campaigns_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"title" varchar NOT NULL,
	"description" text,
	"image" text,
	"is_archived" boolean DEFAULT false NOT NULL,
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
CREATE TABLE "character_basic_stats" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "character_basic_stats_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"character_id" integer NOT NULL,
	"toughness_points" integer DEFAULT 0 NOT NULL,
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
CREATE TABLE "characters" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "characters_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar(256) NOT NULL,
	"level" integer DEFAULT 1 NOT NULL,
	"adventure_rank" "adventureRank",
	"user_id" text NOT NULL,
	"sex" "sex" NOT NULL,
	"age" integer NOT NULL,
	"relative_age" integer,
	"height" integer,
	"marital_status" text,
	"religion" "religion" DEFAULT 'none' NOT NULL,
	"languages" "language"[] DEFAULT '{"common"}',
	"birth_date" date DEFAULT now(),
	"age_strength" integer DEFAULT 1 NOT NULL,
	"race" "race" NOT NULL,
	"occupation" "occupation" DEFAULT 'none' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp
);
--> statement-breakpoint
CREATE TABLE "characters_to_campaigns" (
	"character_id" integer NOT NULL,
	"campaign_id" integer NOT NULL,
	CONSTRAINT "characters_to_campaigns_character_id_campaign_id_pk" PRIMARY KEY("character_id","campaign_id")
);
--> statement-breakpoint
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
--> statement-breakpoint
CREATE TABLE "meele_weapons" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "meele_weapons_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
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
	"average_damage" numeric(6, 1) NOT NULL,
	"crafting_challenge" integer NOT NULL,
	"crafting_challenge_with_finese" integer NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp,
	CONSTRAINT "meele_weapons_name_unique" UNIQUE("name")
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
--> statement-breakpoint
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
CREATE TABLE "users_campaigns" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "users_campaigns_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"user_id" text NOT NULL,
	"campaign_id" integer NOT NULL,
	"role" "campaignRole" DEFAULT 'player' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp
);
--> statement-breakpoint
CREATE TABLE "weapons" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "weapons_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar NOT NULL,
	"weapon_type" "base_weapon_type" NOT NULL,
	"inventory_space" integer DEFAULT 1 NOT NULL,
	"amount_material" integer DEFAULT 1 NOT NULL,
	"crafting_modifier" numeric(3, 1) NOT NULL,
	"handling" "weapon_handling_enum",
	"base_range" integer,
	"weapon_effect" text NOT NULL,
	"hit_modifier" numeric(3, 1) NOT NULL,
	"descripion" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp,
	CONSTRAINT "weapons_name_unique" UNIQUE("name")
);
--> statement-breakpoint
ALTER TABLE "abilities" ADD CONSTRAINT "abilities_requirement_ability_requirements_id_fk" FOREIGN KEY ("requirement") REFERENCES "public"."ability_requirements"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_character_id_characters_id_fk" FOREIGN KEY ("character_id") REFERENCES "public"."characters"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_campaign_id_campaigns_id_fk" FOREIGN KEY ("campaign_id") REFERENCES "public"."campaigns"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "account" ADD CONSTRAINT "account_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "session" ADD CONSTRAINT "session_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "character_abilities" ADD CONSTRAINT "character_abilities_character_id_characters_id_fk" FOREIGN KEY ("character_id") REFERENCES "public"."characters"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "character_abilities" ADD CONSTRAINT "character_abilities_ability_id_abilities_id_fk" FOREIGN KEY ("ability_id") REFERENCES "public"."abilities"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "character_basic_stats" ADD CONSTRAINT "character_basic_stats_character_id_characters_id_fk" FOREIGN KEY ("character_id") REFERENCES "public"."characters"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "characters" ADD CONSTRAINT "characters_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "characters_to_campaigns" ADD CONSTRAINT "characters_to_campaigns_character_id_characters_id_fk" FOREIGN KEY ("character_id") REFERENCES "public"."characters"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "characters_to_campaigns" ADD CONSTRAINT "characters_to_campaigns_campaign_id_campaigns_id_fk" FOREIGN KEY ("campaign_id") REFERENCES "public"."campaigns"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "meele_weapons" ADD CONSTRAINT "meele_weapons_base_weapon_weapons_id_fk" FOREIGN KEY ("base_weapon") REFERENCES "public"."weapons"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "meele_weapons" ADD CONSTRAINT "meele_weapons_material_id_materials_id_fk" FOREIGN KEY ("material_id") REFERENCES "public"."materials"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "range_weapons" ADD CONSTRAINT "range_weapons_base_weapon_weapons_id_fk" FOREIGN KEY ("base_weapon") REFERENCES "public"."weapons"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "range_weapons" ADD CONSTRAINT "range_weapons_material_id_materials_id_fk" FOREIGN KEY ("material_id") REFERENCES "public"."materials"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "users_campaigns" ADD CONSTRAINT "users_campaigns_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "users_campaigns" ADD CONSTRAINT "users_campaigns_campaign_id_campaigns_id_fk" FOREIGN KEY ("campaign_id") REFERENCES "public"."campaigns"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "account_userId_idx" ON "account" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "session_userId_idx" ON "session" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "verification_identifier_idx" ON "verification" USING btree ("identifier");