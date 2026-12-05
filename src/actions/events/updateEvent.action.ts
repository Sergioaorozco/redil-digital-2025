import { ActionError, defineAction } from "astro:actions";
import { updateEvent } from "@/services/events/update-event.service";
import { getValidSession } from "@/utils/auth-utils";
import { updateEventInput } from "./event-input.schema";

export const updateEventAction = defineAction({
  accept: "form",
  input: updateEventInput,

  handler: async (input, { cookies }) => {
    const { user } = await getValidSession(cookies);

    try {
      const event = await updateEvent(input, user.uid);

      return {
        success: true,
        event,
      };
    } catch (error) {
      console.error("Failed to update event", error);
      throw new ActionError({
        code: "INTERNAL_SERVER_ERROR",
        message: "No fue posible actualizar el evento.",
      });
    }
  },
});
