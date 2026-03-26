import type { StateSchema } from "@/app/store/stateSchema";

export const getProductsPageIsLoading = (state: StateSchema) => state.productsPageState.isLoading || false

export const getProductsPageError = (state: StateSchema) => state.productsPageState.error || null

export const getProductsPageList = (state: StateSchema) => state.productsPageState.articles || []

export const getProductsPageLimit = (state: StateSchema) => state.productsPageState.limit || 10

export const getProductsPageSkip = (state: StateSchema) => state.productsPageState.skip || 0

export const getProductsPageTotal = (state: StateSchema) => state.productsPageState.total

export const getProductsPageSortBy = (state: StateSchema) => state.productsPageState.sortBy || 'name'

export const getProductsPageSortOrder = (state: StateSchema) => state.productsPageState.sortOrder || 'asc'

export const getProductsPageSearch = (state: StateSchema) => state.productsPageState.query || ''