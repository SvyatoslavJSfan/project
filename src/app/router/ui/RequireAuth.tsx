
import { Navigate, useLocation } from 'react-router-dom';
import type { JSX } from 'react';
import { RoutePath } from '../config/routerConfig';

export function RequireAuth({ children }: { children: JSX.Element }) {
    const auth = localStorage.getItem('token') || sessionStorage.getItem('token')
    const location = useLocation();

    if (!auth) {

        return <Navigate to={RoutePath.login} state={{ from: location }} replace />;
    }

    return children;
}