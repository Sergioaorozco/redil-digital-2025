import { loginUser, signOutAction, updatePasswordAction, updateProfileAction } from '@/actions/auth';
import {
    archiveEventAction,
    createEventAction,
    getEvents,
    getEventsFromDatabaseAction,
    updateEventAction,
} from "@/actions/events";

export const server = {
    loginUser,
    signOutAction,
    updatePasswordAction,
    updateProfileAction,
    getEvents,
    createEventAction,
    getEventsFromDatabaseAction,
    updateEventAction,
    archiveEventAction,
}
