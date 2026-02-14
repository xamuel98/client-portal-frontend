import type { ComponentType } from 'react';
import React from 'react';
import useAuth from '../../shared/hooks/useAuth';
import { Redirect } from 'piral-core';

type Guard = (C: ComponentType) => ComponentType;

export const requireAuth: Guard = (Component) => {
    return function Guarded(props) {
        const { isAuthenticated } = useAuth();

        if (!isAuthenticated) {
            return <Redirect to="/login" />;
        }
        return <Component {...props} />;
    };
};

export const requireRole = (role: string): Guard => {
    return function withRole(Component) {
        return function Guarded(props) {
        const { isAuthenticated, roles } = useAuth();

        if (!isAuthenticated) {
            return <Redirect to="/login" />;
        }
        if (!roles.includes(role)) {
            return <Redirect to="/forbidden" />;
        }
        return <Component {...props} />;
        };
    };
};
