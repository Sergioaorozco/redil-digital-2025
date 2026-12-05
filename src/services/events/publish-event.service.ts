import { db } from "@/lib/db";
import { and, eq } from "drizzle-orm";
import { redilEvents } from "../../../drizzle/schema";

export async function publishEvent(eventId: string, userId: string) {
  const now = Math.floor(Date.now() / 1000);
  const [event] = await db
    .update(redilEvents)
    .set({
      status: "published",
      modifiedBy: userId,
      updatedAt: now,
    })
    .where(and(eq(redilEvents.id, eventId), eq(redilEvents.status, "draft")))
    .returning();

  if (!event) {
    throw new Error("No fue posible publicar el evento");
  }

  return event;
}
