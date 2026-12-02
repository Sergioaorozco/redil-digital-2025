import { loginUser, signOutAction, updatePasswordAction, updateProfileAction } from '@/actions/auth';
import { createEventAction, getEvents } from "@/actions/events";

export const server = {
    loginUser,
    signOutAction,
    updatePasswordAction,
    updateProfileAction,
    getEvents,
    createEventAction,
}
