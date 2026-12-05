import { sqliteTable, check, text, integer } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

export const redilEvents = sqliteTable(
  "redil_events",
  {
    id: text().primaryKey().notNull(),
    title: text().notNull(),
    description: text(),
    startsAt: integer("starts_at").notNull(),
    recurrenceFrequency: text("recurrence_frequency"),
    recurrenceUntil: integer("recurrence_until"),
    status: text().default("draft").notNull(),
    createdBy: text("created_by").notNull(),
    modifiedBy: text("modified_by"),
    archivedBy: text("archived_by"),
    archivedAt: integer("archived_at"),
    createdAt: integer("created_at").notNull(),
    updatedAt: integer("updated_at").notNull(),
  },
  (table) => [
    check(
      "redil_events_check_1",
      sql`status IN ('draft', 'published', 'cancelled', 'archived')`,
    ),
    check(
      "redil_events_check_2",
      sql`recurrence_frequency IS NULL OR recurrence_frequency IN ('daily', 'weekly', 'monthly')`,
    ),
    check(
      "redil_events_check_3",
      sql`recurrence_frequency IS NULL OR recurrence_until IS NOT NULL`,
    ),
    check(
      "redil_events_check_4",
      sql`recurrence_until IS NULL OR recurrence_until >= starts_at`,
    ),
  ],
);
