import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { User, UserSchema } from "../types/userTypes"
import { fetchUser } from "../services/fetchUser";

const initialState: UserSchema = {
    _inited: false,
    error: undefined,
    isLoading: false,
    authData: {},
    rememberMe: false
}

export const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setAuthData: (state, { payload }:PayloadAction<User>) => {
            state.authData = {
                username: payload.username,
                accessToken: payload.accessToken
            }       
        },
        setRememberMe: (state, { payload }:PayloadAction<boolean>) => {
            state.rememberMe = payload
        }
    },

    extraReducers: (builder) => {
        builder
            .addCase(fetchUser.pending, (state) => {
                state.error = undefined
                state.isLoading = true
        
                })
            .addCase(fetchUser.fulfilled, (state, action,) => {
                        state.isLoading = false
                        if(!action.payload) {
                            state.error = 'Неверный логин или пароль'
                            return
                        }
                        state.error = undefined
                        
                    })
            .addCase(fetchUser.rejected, (state, action) => {
                        state.isLoading = false
                        state.error = action.payload
                    });
    },
})

export const { actions: userActions } = userSlice
export const { reducer: userReducer } = userSlice