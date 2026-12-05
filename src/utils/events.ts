import type { Event, EventStatus } from "@/types/eventsTypes";

type DatabaseEvent = {
    id: string;
    title: string;
    description: string | null;
    startsAt: number;
    status: string;
}

const COLOMBIA_TIME_ZONE = "America/Bogota";

export function getUpcomingEvents(databseEvents: DatabaseEvent[]): Event[] {
    const now = new Date();
    return databseEvents
        .map((event) => {
            const date = new Date(event.startsAt * 1000)

            return {
                id: event.id,
                title: event.title,
                description: event.description ?? "",
                status: event.status as EventStatus,
                date,
                time: date.toLocaleTimeString("es-CO", {
                    timeZone: COLOMBIA_TIME_ZONE,
                    hour: "numeric",
                    minute: "2-digit"
                })
            }
        })
        .filter((event) => event.date >= now)
        .sort((a,b) => a.date.getTime() - b.date.getTime());
}
