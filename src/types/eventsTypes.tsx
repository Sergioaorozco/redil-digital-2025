export interface Event {
  id?: string;
  title: string;
  description?: string;
  date: Date;
  time: string;
}

export interface EventFormValues {
  id?: string;
  title: string;
  description: string;
  startsAt: string;
  endsAt: string;
}
