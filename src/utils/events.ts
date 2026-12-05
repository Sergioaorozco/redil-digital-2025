import type { Event, EventStatus } from "@/types/eventsTypes";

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
    return databseEvents
        .flatMap((event) => {
            const occurrences: Date[] = [];
            let date = new Date(event.startsAt * 1000);
            const until = event.recurrenceUntil
                ? new Date(event.recurrenceUntil * 1000)
                : date;

            do {
                occurrences.push(date);
                if (!event.recurrenceFrequency) break;
                date = new Date(date);
                if (event.recurrenceFrequency === "daily") date.setUTCDate(date.getUTCDate() + 1);
                if (event.recurrenceFrequency === "weekly") date.setUTCDate(date.getUTCDate() + 7);
                if (event.recurrenceFrequency === "monthly") {
                    const dayOfMonth = date.getUTCDate();
                    date.setUTCDate(1);
                    date.setUTCMonth(date.getUTCMonth() + 1);
                    const lastDayOfMonth = new Date(
                        Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0),
                    ).getUTCDate();
                    date.setUTCDate(Math.min(dayOfMonth, lastDayOfMonth));
                }
            } while (date <= until);

            return occurrences.map((date, index) => ({
                id: event.id,
                title: event.title,
                description: event.description ?? "",
                status: event.status as EventStatus,
                date,
                isRecurringOccurrence: index > 0,
                time: date.toLocaleTimeString("es-CO", {
                    timeZone: COLOMBIA_TIME_ZONE,
                    hour: "numeric",
                    minute: "2-digit"
                })
            }));
        })
        .filter((event) => event.date >= now)
        .sort((a,b) => a.date.getTime() - b.date.getTime());
}
