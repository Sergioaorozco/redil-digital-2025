export type EventId = string;

export interface Event {
  id?: EventId;
  title: string;
  description?: string;
  date: Date;
  time: string;
}

export interface EventFormValues {
  id?: EventId;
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
