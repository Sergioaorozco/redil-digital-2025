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

const optionalTimestamp = z.preprocess(
  datetimeToTimestamp,
  z.coerce.number().int().positive().optional(),
);

const eventFields = {
  title: z.string().trim().min(1, "El Título es requerido"),
  description: z.string().trim().optional(),
  startsAt: requiredTimestamp,
  endsAt: optionalTimestamp,
};

export const createEventIntent = z.enum(["draft", "publish"]);

const validateDateRange = (data: { startsAt: number; endsAt?: number }) =>
  data.endsAt === undefined || data.endsAt >= data.startsAt;

const dateRangeError = {
  message: "Fecha finalización debe ser después de fecha de inicio",
  path: ["endsAt"],
};

export const createEventInput = z
  .object({
    ...eventFields,
    intent: createEventIntent.default("draft"),
  })
  .refine(validateDateRange, dateRangeError);

export const updateEventInput = z
  .object({
    id: z.string().uuid(),
    ...eventFields,
  })
  .refine(validateDateRange, dateRangeError);
