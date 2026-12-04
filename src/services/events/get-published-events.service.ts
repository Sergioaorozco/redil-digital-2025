import { db } from "@/lib/db";
import { eq } from "drizzle-orm";
import { redilEvents } from "drizzle/schema";

export function getPublishedEvents() {
    return db.select().from(redilEvents).where(eq(redilEvents.status, 'published'))
}