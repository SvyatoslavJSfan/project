import type { StateSchema } from "@/app/store/stateSchema";

export const getRememberUser = (state: StateSchema) => state.user.rememberMe
export const getToken = (state: StateSchema) => state.user.authData?.accessToken