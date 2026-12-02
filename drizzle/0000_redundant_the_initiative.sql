-- Current sql file was generated after introspecting the database
-- If you want to run this migration please uncomment this code before executing migrations
/*
CREATE TABLE `redil_events` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`description` text,
	`starts_at` integer NOT NULL,
	`ends_at` integer,
	`status` text DEFAULT 'draft' NOT NULL,
	`created_by` text NOT NULL,
	`modified_by` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	CONSTRAINT "redil_events_check_1" CHECK(status IN ('draft', 'published', 'cancelled', 'archived')),
	CONSTRAINT "redil_events_check_2" CHECK(ends_at IS NULL OR ends_at >= starts_at)
);

*/
