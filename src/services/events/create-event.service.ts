import { db } from "@/lib/db";
import { redilEvents } from "../../../drizzle/schema";

export type CreateEventInput = {
    title: string;
    description?: string;
    startsAt: number;
    recurrenceFrequency?: "daily" | "weekly" | "monthly";
    recurrenceUntil?: number;
    status: "draft" | "published";
};


/**
 * Insert a valid event into the database.
 * @param input - The user-editable event fields.
 * @param userId - The authenticated Firebase user ID.
 * @returns The inserted event object.
 */
export async function createEvent(
    input: CreateEventInput,
    userId: string,
) {
    const now = Math.floor(Date.now() / 1000);
    const [event] = await db
        .insert(redilEvents)
        .values({
            id: crypto.randomUUID(),
            title: input.title,
            description: input.description ?? null,
            startsAt: input.startsAt,
            recurrenceFrequency: input.recurrenceFrequency ?? null,
            recurrenceUntil: input.recurrenceUntil ?? null,
            status: input.status,
            createdBy: userId,
            modifiedBy: null,
            createdAt: now,
            updatedAt: now,
        })
        .returning();

    if (!event) {
        throw new Error("Event could not be created");
    }

    return event;
}
