import { ActionError, defineAction } from "astro:actions";
import { getEvents } from "@/services/events/get-event.services";
import { z } from "astro:schema";

export const getEventsFromDatabaseAction = defineAction({
    input: z.object({}),
    handler: async() => {
        try {
            return await getEvents();
        } catch {
            throw new ActionError({
                code: 'INTERNAL_SERVER_ERROR',
                message: 'Ocurrio un error, consultando los eventos.'
            })
        }
    }
})