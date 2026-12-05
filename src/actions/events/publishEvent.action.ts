import { ActionError, defineAction } from "astro:actions";
import { z } from "astro:schema";
import { getValidSession } from "@/utils/auth-utils";
import { publishEvent } from "@/services/events/publish-event.service";

export const publishEventAction = defineAction({
  input: z.object({
    id: z.string().uuid(),
  }),
  handler: async ({ id }, { cookies }) => {
    const { user } = await getValidSession(cookies);

    try {
      const event = await publishEvent(id, user.uid);

      return {
        success: true,
        event,
      };
    } catch {
      throw new ActionError({
        code: "INTERNAL_SERVER_ERROR",
        message: "No fue posible publicar el evento.",
      });
    }
  },
});
