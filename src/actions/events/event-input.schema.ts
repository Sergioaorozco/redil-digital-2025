import { z } from "astro:schema";

const datetimeToTimestamp = (value: unknown) => {
  if (value === "" || value === undefined) return undefined;
  if (typeof value !== "string") return value;

  const colombiaDate = new Date(`${value}:00-05:00`);
  const milliseconds = colombiaDate.getTime();

  if (Number.isNaN(milliseconds)) {
    return value;
  }

  return Math.floor(milliseconds / 1000);
};

const requiredTimestamp = z.preprocess(
  datetimeToTimestamp,
  z.coerce.number().int().positive(),
);

const optionalDateEndTimestamp = z.preprocess(
  (value) => {
    if (value === "" || value === null || value === undefined) return undefined;
    if (typeof value !== "string") return value;

    const date = new Date(`${value}T23:59:59-05:00`);
    return Number.isNaN(date.getTime())
      ? value
      : Math.floor(date.getTime() / 1000);
  },
  z.coerce.number().int().positive().optional(),
);

const recurrenceFrequency = z.preprocess(
  (value) => (value === "" || value === null ? undefined : value),
  z.enum(["daily", "weekly", "monthly"]).optional(),
);

const eventFields = {
  title: z.string().trim().min(1, "El Título es requerido"),
  description: z.string().trim().optional(),
  startsAt: requiredTimestamp,
  recurrenceFrequency,
  recurrenceUntil: optionalDateEndTimestamp,
};

export const createEventIntent = z.enum(["draft", "publish"]);

const validateRecurrence = (data: {
  startsAt: number;
  recurrenceFrequency?: string;
  recurrenceUntil?: number;
}) =>
  (!data.recurrenceFrequency && data.recurrenceUntil === undefined) ||
  (Boolean(data.recurrenceFrequency) &&
    data.recurrenceUntil !== undefined &&
    data.recurrenceUntil >= data.startsAt);

const dateRangeError = {
  message: "La fecha de repetición debe ser posterior a la fecha de inicio",
  path: ["recurrenceUntil"],
};

export const createEventInput = z
  .object({
    ...eventFields,
    intent: createEventIntent.default("draft"),
  })
  .refine(validateRecurrence, dateRangeError);

export const updateEventInput = z
  .object({
    id: z.string().uuid(),
    ...eventFields,
  })
  .refine(validateRecurrence, dateRangeError);
