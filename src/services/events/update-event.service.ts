import type { UpdateEventInput } from "@/types/eventsTypes";

import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { redilEvents } from "drizzle/schema";

/**
 * Update an existing event
 * @id required id to update specific event
 */
export async function updateEvent(
  input: UpdateEventInput,
  userId: string,
) {

  const now = Math.floor(Date.now() / 1000);

  const [event] = await db
    .update(redilEvents)
    .set({
      title: input.title,
      description: input.description ?? null,
      startsAt: input.startsAt,
      recurrenceFrequency: input.recurrenceFrequency ?? null,
      recurrenceUntil: input.recurrenceUntil ?? null,
      modifiedBy: userId,
      updatedAt: now,
    })
    .where(eq(redilEvents.id, input.id))
    .returning();

    if (!event) {
      throw new Error("Error al actualizar el evento");
    }

    return event;
}
