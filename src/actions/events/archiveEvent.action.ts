import { ActionError, defineAction } from "astro:actions";
import { z } from "astro:schema";
import { archiveEvent } from "@/services/events/archive-event.service";
import { getValidSession } from "@/utils/auth-utils";

export const archiveEventAction = defineAction({
    input: z.object({
        id: z.string().uuid(),
    }),
    handler: async({id}, {cookies}) => {
        const { user } = await getValidSession(cookies);
        try {
            const event = await archiveEvent(id, user.uid);
            return {
                success: true,
                event,
            }
        } catch {
            throw new ActionError({
                code:"INTERNAL_SERVER_ERROR",
                message: "No fue posible archivar el evento."
            })
        }
    }
})