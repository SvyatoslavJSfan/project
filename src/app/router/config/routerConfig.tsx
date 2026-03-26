import { AddArticlePage } from '@/pages/addArticlePage';
import { LoginPage } from '@/pages/loginPage';
import { NotFoundPage } from '@/pages/notFoundPage/NotFoundPage';
import { ProductsPage } from '@/pages/productsPage/ui/ProductsPage';
import type { RouteProps } from 'react-router-dom';


export type AppRoutesProps = RouteProps & {
    authOnly?: boolean;
}

export enum AppRoutes {
    MAIN = 'main',
    LOGIN = 'login',
    ADD_ARTICLE = 'add_article',
    NOT_FOUND = 'not_found',
}

export const RoutePath: Record<AppRoutes, string> = {
    [AppRoutes.MAIN]: '/',
    [AppRoutes.LOGIN]: '/login',
    [AppRoutes.ADD_ARTICLE]: '/add-article',
    [AppRoutes.NOT_FOUND]: '*',
};

export const routeConfig: Record<AppRoutes, AppRoutesProps> = {
    [AppRoutes.MAIN]: {
        path: RoutePath.main,
        element: <ProductsPage/>,
        authOnly: true
    },
    [AppRoutes.LOGIN]: {
        path: RoutePath.login,
        element: <LoginPage />,
    },
    [AppRoutes.ADD_ARTICLE]: {
        path: RoutePath.add_article,
        element: <AddArticlePage/>,
        authOnly: true
    },
    [AppRoutes.NOT_FOUND]: {
        path: RoutePath.not_found,
        element: <NotFoundPage />,
    },
};