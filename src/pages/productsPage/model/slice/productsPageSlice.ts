import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { fetchProductsList } from '../services/fetchProductsList'
import type { ProductsPageState } from '../types/articlesPageTypes'



const initialState: ProductsPageState = { 
    isLoading: false,
    error: null,
    articles: [],
    limit: 10,
    skip: 0,
    total: 0,
    sortBy: 'name',
    sortOrder: 'asc',
    query: ''
}



const productsPageSlice = createSlice({
  name: 'productsPage',
  initialState,
  reducers: {
    setPage(state, action: PayloadAction<number>) {
        state.skip = action.payload
    },
    setNumberOfPages(state, action: PayloadAction<number>) {
        state.total = action.payload
    },
    setSortBy(state, action: PayloadAction<ProductsPageState['sortBy']>) {
        state.sortBy = action.payload
    },
    setSortOrder(state, action: PayloadAction<ProductsPageState['sortOrder']>) {
        state.sortOrder = action.payload
    },
    setQuery(state, action: PayloadAction<string>) {
        state.query = action.payload
    },
   
  },
extraReducers: (builder) => {
        builder
            .addCase(fetchProductsList.pending, (state) => {
                state.error = null
                state.isLoading = true

            })
            .addCase(fetchProductsList.fulfilled, (
                state,
                action,
            ) => {
                state.isLoading = false
                state.articles = action.payload
            })
            .addCase(fetchProductsList.rejected, (state) => {
                state.isLoading = false
                state.error = 'Error fetching articles'
            });
    },
})

export const { reducer: productsPageReducer } = productsPageSlice
export const { actions: productsPageActions } = productsPageSlice