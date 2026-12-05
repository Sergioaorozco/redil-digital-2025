export type EventId = string;
export type EventStatus = "draft" | "published" | "cancelled" | "archived";
export type RecurrenceFrequency = "daily" | "weekly" | "monthly";

export interface Event {
  id?: EventId;
  title: string;
  description?: string;
  date: Date;
  time: string;
  status: EventStatus;
  recurrenceFrequency?: RecurrenceFrequency;
  recurrenceUntil?: Date;
}

export interface EventFormValues {
  id?: EventId;
  status?: EventStatus;
  title: string;
  description: string;
  startsAt: string;
  recurrenceFrequency: RecurrenceFrequency | "";
  recurrenceUntil: string;
}

export interface UpdateEventInput {
  id: EventId;
  title: string;
  description?: string;
  startsAt: number;
  recurrenceFrequency?: RecurrenceFrequency;
  recurrenceUntil?: number;
}

export interface DeleteEventInput {
  id: EventId;
}
