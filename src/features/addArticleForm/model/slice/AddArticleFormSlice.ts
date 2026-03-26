import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { AddArticleFormState } from '../types/addArticleFormTypes'
import { addArticleService } from '../services/addArticleService'



const initialState: AddArticleFormState = { 
    isLoading: false,
    error: null,
    success: undefined
}



const addArticleFormSlice = createSlice({
  name: 'addArticleForm',
  initialState,
  reducers: {
    setAddArticleError(state, action: PayloadAction<string | null>) {
        state.error = action.payload
    },
    setAddArticleSuccess(state, action: PayloadAction<boolean | undefined>) {
        state.success = action.payload
    },

   
  },
extraReducers: (builder) => {
        builder
            .addCase(addArticleService.pending, (state) => {
                state.error = null
                state.isLoading = true

            })
            .addCase(addArticleService.fulfilled, (
                state
            ) => {
                state.isLoading = false
                state.success = true
                state.error = null
            })
            .addCase(addArticleService.rejected, (state) => {
                state.isLoading = false
                state.error = 'Что-то пошло не так при добавлении товара'
            });
    },
})

export const { reducer: addArticleFormReducer } = addArticleFormSlice
export const { actions: addArticleFormActions } = addArticleFormSlice