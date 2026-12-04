import { db } from "@/lib/db";
import { eq } from "drizzle-orm";
import type { EventId } from "@/types/eventsTypes";
import { redilEvents } from "drizzle/schema";

/**
 * Delete an event given specific id and user id
 * @id Specific event to be deleted
 * @userId Valid session ID to update the event
 */
export async function archiveEvent(eventId: EventId, userId: string,) {
  const now = Math.floor(Date.now() / 1000);
  const [event] = await db
    .update(redilEvents)
    .set({
      status: "archived",
      archivedBy: userId,
      archivedAt: now,
      modifiedBy: userId,
      updatedAt: now,
    })
    .where(eq(redilEvents.id, eventId))
    .returning()

  if (!event) {
    throw new Error("No fue posible archivar el evento")
  }

  return event;
}