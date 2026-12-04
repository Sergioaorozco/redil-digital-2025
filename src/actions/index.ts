import { loginUser, signOutAction, updatePasswordAction, updateProfileAction } from '@/actions/auth';
import {
    archiveEventAction,
    createEventAction,
    getAllEventsAction,
    getEventByIdAction,
    updateEventAction,
    getPublishedEventsAction
} from "@/actions/events";

export const server = {
    loginUser,
    signOutAction,
    updatePasswordAction,
    updateProfileAction,
    createEventAction,
    getAllEventsAction,
    getEventByIdAction,
    updateEventAction,
    archiveEventAction,
    getPublishedEventsAction
}
