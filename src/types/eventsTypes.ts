export type EventId = string;
export type EventStatus = "draft" | "published" | "cancelled" | "archived";

export interface Event {
  id?: EventId;
  title: string;
  description?: string;
  date: Date;
  time: string;
  status: EventStatus;
}

export interface EventFormValues {
  id?: EventId;
  status?: EventStatus;
  title: string;
  description: string;
  startsAt: string;
  endsAt: string;
}

export interface UpdateEventInput {
  id: EventId;
  title: string;
  description?: string;
  startsAt: number;
  endsAt?: number;
}

export interface DeleteEventInput {
  id: EventId;
}
