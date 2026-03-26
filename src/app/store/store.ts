import { configureStore, type ReducersMapObject } from '@reduxjs/toolkit'
import type { StateSchema, ThunkExtraArg } from './stateSchema'
import { $api } from '@/shared/api/api'
import { userReducer } from '@/entities/user'
import { addArticleFormReducer } from '@/features/addArticleForm'
import { productsPageReducer } from '@/pages/productsPage'



export function createReduxStore(
    initialState: StateSchema, 
) {

    const rootReducers: ReducersMapObject<StateSchema> = {
            user: userReducer,
            addArticleForm: addArticleFormReducer,
            productsPageState: productsPageReducer
    }

    const extraArg: ThunkExtraArg = {

        //@ts-ignore
        api: $api
    }

    const store = configureStore({
        
        reducer: rootReducers,
        preloadedState: initialState,
        middleware: getDefaultMiddleware => getDefaultMiddleware({
            thunk: {
                extraArgument: extraArg
            }
        })
    })


    return store
}

export type AppDispatch = ReturnType<typeof createReduxStore>['dispatch']


















// const rootReducers: ReducersMapObject<StateSchema> = {
//     articles: articlesListReducer
// }

// const extraArg: ThunkExtraArg = {
//     // eslint-disable-next-line @typescript-eslint/ban-ts-comment
//     //@ts-expect-error
//         api: $api
//     }

// export const store = configureStore({
//   reducer: rootReducers,
//    middleware: getDefaultMiddleware => getDefaultMiddleware({
//             thunk: {
//                 extraArgument: extraArg
//             }
//         })
// })

// // Infer the `RootState` and `AppDispatch` types from the store itself
// export type RootState = ReturnType<typeof store.getState>
// // Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
// export type AppDispatch = typeof store.dispatch