import React, { type ReactNode } from 'react';
import { Provider } from 'react-redux';
import { createReduxStore } from './store';
import type { StateSchema } from './stateSchema';



interface StoreProviderProps {
    children?: ReactNode;
    initialState?: DeepPartial<StateSchema>
}

export const StoreProvider = (props: StoreProviderProps) => {

    const {
        children,
        initialState
    } = props


    const store = createReduxStore(
        initialState as StateSchema, 
    
    )

    return (
        <Provider store={store}>
            {children}
        </Provider>
    );
}