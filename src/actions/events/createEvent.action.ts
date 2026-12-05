import { getValidSession } from "@/utils/auth-utils";
import { ActionError, defineAction } from "astro:actions";
import { createEvent } from "@/services/events/create-event.service";
import { createEventInput } from "./event-input.schema";
export const createEventAction = defineAction({
  accept: "form",
  input: createEventInput,

  handler: async (Input, { cookies }) => {
    const { user } = await getValidSession(cookies);

    try {
      const event = await createEvent(
        {
          ...Input,
          status: Input.intent === "publish" ? "published" : "draft",
        },
        user.uid,
      );

      return {
        success: true,
        event,
      }
    } catch (error) {
      console.error("Failed to create event", error);
      throw new ActionError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Hubo un error al crear el Evento."
      })
    }
  }
})
