import { db } from "@/lib/db";
import { eq } from "drizzle-orm";
import { redilEvents } from "drizzle/schema";
import type { EventId } from "@/types/eventsTypes";

export async function getEventById(eventId: EventId) {
    const [event] = await db
        .select()
        .from(redilEvents)
        .where(eq(redilEvents.id, eventId));

    return event;
}
