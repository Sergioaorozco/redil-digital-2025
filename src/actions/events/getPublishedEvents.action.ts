import { ActionError, defineAction } from "astro:actions";
import { getPublishedEvents } from "@/services/events/get-published-events.service";

export const getPublishedEventsAction = defineAction({
    handler: async() => {
        try {
            return await getPublishedEvents()
        } catch {
            throw new ActionError({
                code: "INTERNAL_SERVER_ERROR",
                message: "No fue posible cargar los eventos publicados"
            })
        }
    }
})