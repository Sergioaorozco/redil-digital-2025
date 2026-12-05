import type {
    Event,
    EventStatus,
    RecurrenceFrequency,
} from "@/types/eventsTypes";

type DatabaseEvent = {
    id: string;
    title: string;
    description: string | null;
    startsAt: number;
    recurrenceFrequency: string | null;
    recurrenceUntil: number | null;
    status: string;
}

const COLOMBIA_TIME_ZONE = "America/Bogota";

export function getUpcomingEvents(databseEvents: DatabaseEvent[]): Event[] {
    const now = new Date();
    const events = databseEvents
        .map((event) => {
            const date = getNextOccurrence(event, now);
            if (!date) return null;

            const recurrenceFrequency = event.recurrenceFrequency as
                | RecurrenceFrequency
                | null;

            return {
                id: event.id,
                title: event.title,
                description: event.description ?? "",
                status: event.status as EventStatus,
                date,
                recurrenceFrequency: recurrenceFrequency ?? undefined,
                recurrenceUntil: event.recurrenceUntil
                    ? new Date(event.recurrenceUntil * 1000)
                    : undefined,
                time: date.toLocaleTimeString("es-CO", {
                    timeZone: COLOMBIA_TIME_ZONE,
                    hour: "numeric",
                    minute: "2-digit"
                })
            };
        })
        .filter((event): event is NonNullable<typeof event> => event !== null);

    return events.sort((a, b) => a.date.getTime() - b.date.getTime());
}

function getNextOccurrence(event: DatabaseEvent, now: Date) {
    let date = new Date(event.startsAt * 1000);
    const until = event.recurrenceUntil
        ? new Date(event.recurrenceUntil * 1000)
        : null;

    const frequency = event.recurrenceFrequency as RecurrenceFrequency | null;

    while (frequency && date < now) {
        date = advanceOccurrence(date, frequency);
    }

    return until && date > until ? null : date;
}

function advanceOccurrence(date: Date, frequency: RecurrenceFrequency) {
    const next = new Date(date);

    if (frequency === "daily") next.setUTCDate(next.getUTCDate() + 1);
    if (frequency === "weekly") next.setUTCDate(next.getUTCDate() + 7);
    if (frequency === "monthly") {
        const dayOfMonth = next.getUTCDate();
        next.setUTCDate(1);
        next.setUTCMonth(next.getUTCMonth() + 1);
        const lastDayOfMonth = new Date(
            Date.UTC(next.getUTCFullYear(), next.getUTCMonth() + 1, 0),
        ).getUTCDate();
        next.setUTCDate(Math.min(dayOfMonth, lastDayOfMonth));
    }

    return next;
}
