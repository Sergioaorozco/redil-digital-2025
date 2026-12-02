import { getValidSession } from "@/utils/auth-utils";
import { ActionError, defineAction } from "astro:actions";
import { z } from "astro:schema";
import { createEvent } from "@/services/events/create-event.service";

const optionalTImestamp = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z.coerce.number().int().positive().optional(),
)

const createEventInput = z
  .object({
    title: z.string().trim().min(1, "El Título es requerido"),
    description: z.string().trim().optional(),
    startsAt: z.coerce.number().int().positive(),
    endsAt: optionalTImestamp
  })
  .refine(
    (data) => data.endsAt === undefined || data.endsAt >= data.startsAt,
    {
      message: "Fecha finalización debe ser después de fecha de inicio",
      path: ["endsAt"],
    }
  )

  export const createEvent = defineAction({
    accept: "form",
    input: createEventInput,

    handler: async (Input, {cookies}) => {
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