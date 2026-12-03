import { db } from "@/lib/db";
import { redilEvents } from "../../../drizzle/schema";

/**
 * Retrieves a list of events using the database
 */
export function getEvents() {
    return db.select().from(redilEvents);
}