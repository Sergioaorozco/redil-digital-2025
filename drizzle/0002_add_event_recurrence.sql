CREATE TABLE `redil_events_new` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`description` text,
	`starts_at` integer NOT NULL,
	`recurrence_frequency` text,
	`recurrence_until` integer,
	`status` text DEFAULT 'draft' NOT NULL,
	`created_by` text NOT NULL,
	`modified_by` text,
	`archived_by` text,
	`archived_at` integer,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	CONSTRAINT `redil_events_check_1` CHECK(status IN ('draft', 'published', 'cancelled', 'archived')),
	CONSTRAINT `redil_events_check_2` CHECK(recurrence_frequency IS NULL OR recurrence_frequency IN ('daily', 'weekly', 'monthly')),
	CONSTRAINT `redil_events_check_3` CHECK(recurrence_frequency IS NULL OR recurrence_until IS NOT NULL),
	CONSTRAINT `redil_events_check_4` CHECK(recurrence_until IS NULL OR recurrence_until >= starts_at)
);
--> statement-breakpoint
INSERT INTO `redil_events_new` (`id`, `title`, `description`, `starts_at`, `status`, `created_by`, `modified_by`, `archived_by`, `archived_at`, `created_at`, `updated_at`)
SELECT `id`, `title`, `description`, `starts_at`, `status`, `created_by`, `modified_by`, `archived_by`, `archived_at`, `created_at`, `updated_at`
FROM `redil_events`;
--> statement-breakpoint
DROP TABLE `redil_events`;
--> statement-breakpoint
ALTER TABLE `redil_events_new` RENAME TO `redil_events`;
