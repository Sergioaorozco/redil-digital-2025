import { sqliteTable, check, text, integer } from "drizzle-orm/sqlite-core"
  import { sql } from "drizzle-orm"

export const redilEvents = sqliteTable("redil_events", {
	id: text().primaryKey().notNull(),
	title: text().notNull(),
	description: text(),
	startsAt: integer("starts_at").notNull(),
	endsAt: integer("ends_at"),
	status: text().default("draft").notNull(),
	createdBy: text("created_by").notNull(),
	modifiedBy: text("modified_by"),
	archivedBy: text("archived_by"),
	archivedAt: integer("archived_at"),
	createdAt: integer("created_at").notNull(),
	updatedAt: integer("updated_at").notNull(),
},
(table) => [
	check("redil_events_check_1", sql`status IN ('draft', 'published', 'cancelled', 'archived')`),
	check("redil_events_check_2", sql`ends_at IS NULL OR ends_at >= starts_at`),
]);
