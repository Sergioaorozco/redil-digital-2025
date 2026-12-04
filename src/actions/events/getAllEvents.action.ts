import { ActionError, defineAction } from "astro:actions";
import { getEvents } from "@/services/events/get-event.services";
import { getValidSession } from "@/utils/auth-utils";
import { z } from "astro:schema";

export const getAllEventsAction = defineAction({
    input: z.object({}),
    handler: async(_, { cookies }) => {
        // The members page may display drafts, so validate the session here.
        await getValidSession(cookies);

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
