import { ActionError, defineAction } from "astro:actions";
import { z } from "astro:schema";
import { getEventById } from "@/services/events/get-event-by-id.service";
import { getValidSession } from "@/utils/auth-utils";

export const getEventByIdAction = defineAction({
    input: z.object({
        id: z.string().uuid(),
    }),
    handler: async ({ id }, { cookies }) => {
        await getValidSession(cookies);

        try {
            const event = await getEventById(id);

            if (!event) {
                throw new ActionError({
                    code: "NOT_FOUND",
                    message: "Evento no encontrado.",
                });
            }

            return event;
        } catch (error) {
            if (error instanceof ActionError) {
                throw error;
            }

            throw new ActionError({
                code: "INTERNAL_SERVER_ERROR",
                message: "No fue posible consultar el evento.",
            });
        }
    },
});
