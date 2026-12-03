import { getValidSession } from "@/utils/auth-utils";
import { ActionError, defineAction } from "astro:actions";
import { z } from "astro:schema";
import { createEvent } from "@/services/events/create-event.service";

const datetimeToTimestamp = (value: unknown) => {
  if (value === "" || value === undefined) return undefined;
  if (typeof value !== "string") return value;

  const colombiaDate = new Date(`${value}:00-05:00`);
  const milliseconds = colombiaDate.getTime();

  if (Number.isNaN(milliseconds)) {
    return value;
  }

  // Database expects Unix timestamp in seconds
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

const createEventInput = z
  .object({
    title: z.string().trim().min(1, "El Título es requerido"),
    description: z.string().trim().optional(),
    startsAt: requiredTimestamp,
    endsAt: optionalTimestamp
  })
  .refine(
    (data) => data.endsAt === undefined || data.endsAt >= data.startsAt,
    {
      message: "Fecha finalización debe ser después de fecha de inicio",
      path: ["endsAt"],
    }
  )
export const createEventAction = defineAction({
  accept: "form",
  input: createEventInput,

  handler: async (Input, { cookies }) => {
    const { user } = await getValidSession(cookies);

    try {
      const event = await createEvent(Input, user.uid);

      return {
        success: true,
        event,
      }
    } catch {
      throw new ActionError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Hubo un error al crear el Evento."
      })
    }
  }
})
