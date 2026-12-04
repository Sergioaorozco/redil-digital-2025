import { loginUser, signOutAction, updatePasswordAction, updateProfileAction } from '@/actions/auth';
import {
    archiveEventAction,
    createEventAction,
    getAllEventsAction,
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
    updateEventAction,
    archiveEventAction,
    getPublishedEventsAction
}
