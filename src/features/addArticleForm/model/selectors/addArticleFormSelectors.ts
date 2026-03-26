import type { StateSchema } from "@/app/store/stateSchema";

export const getAddArticleFormError = (state: StateSchema) => state.addArticleForm?.error || null
export const getAddArticleFormSuccess = (state: StateSchema) => state.addArticleForm?.success || undefined
export const getAddArticleFormLoading = (state: StateSchema) => state.addArticleForm?.isLoading || false