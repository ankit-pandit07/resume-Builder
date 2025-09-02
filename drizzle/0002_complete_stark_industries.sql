ALTER TABLE "document" ALTER COLUMN "status" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "document" ALTER COLUMN "status" SET DEFAULT 'private'::text;--> statement-breakpoint
DROP TYPE "public"."status";--> statement-breakpoint
CREATE TYPE "public"."status" AS ENUM('archived', 'private', 'public');--> statement-breakpoint
ALTER TABLE "document" ALTER COLUMN "status" SET DEFAULT 'private'::"public"."status";--> statement-breakpoint
ALTER TABLE "document" ALTER COLUMN "status" SET DATA TYPE "public"."status" USING "status"::"public"."status";--> statement-breakpoint
ALTER TABLE "document" ALTER COLUMN "theme_color" SET DATA TYPE varchar(255);--> statement-breakpoint
ALTER TABLE "document" ALTER COLUMN "theme_color" SET DEFAULT '#7c3aed';--> statement-breakpoint
ALTER TABLE "document" ADD COLUMN "created_at" timestamp DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "document" ADD COLUMN "updated_at" timestamp DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "document" DROP COLUMN "create_at";