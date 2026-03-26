import type { UserSchema } from "@/entities/user";
import type { Dispatch } from "@reduxjs/toolkit/react";
import type { AxiosInstance } from "node_modules/axios/index.d.cts";
import type { AddArticleFormState } from "@/features/addArticleForm/model/types/addArticleFormTypes";
import type { ProductsPageState } from "@/pages/productsPage";


export interface StateSchema {
    user: UserSchema,
    addArticleForm: AddArticleFormState,
    productsPageState: ProductsPageState

}

export interface ThunkExtraArg {
    api: AxiosInstance
}

export interface ThunkConfig<T> {
    rejectValue: T,
    extra: ThunkExtraArg,
    dispatch?: Dispatch,
    state: StateSchema
}