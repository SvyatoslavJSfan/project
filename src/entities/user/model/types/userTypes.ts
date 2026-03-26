export interface User {
    username?: string,
    accessToken?: string
}

export interface UserSchema {
    authData?: User
    _inited: boolean
    error: undefined | string
    isLoading: boolean,
    rememberMe: boolean
}