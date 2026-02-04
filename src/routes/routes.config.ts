/**
 * Application route constants
 * Centralized definitions for type safety and maintainability
 */

export const ROUTES = {
    LOGIN: '/login',
    REGISTER: '/register',
    ABOUT: '/about',
    HOME: '/',
    NOT_FOUND: '/404',
    SERVER_ERROR: '/500',
};

/**
 * User roles for authorization
 */
export const USER_ROLES = {
    ADMIN: 'admin',
    USER: 'user'
};

/**
 * Route metadata for navigation and breadcrumbs
 */
export const ROUTE_METADATA = {
    [ROUTES.LOGIN]: { 
        title: 'Login', 
        description: 'User login page',
        requiresAuth: false 
    },
    [ROUTES.REGISTER]: { 
        title: 'Register', 
        description: 'User registration page',
        requiresAuth: false 
    },
    [ROUTES.HOME]: { 
        title: 'Home', 
        description: 'Welcome to the Home Page',
        requiresAuth: true,
        //requiredRoles: [USER_ROLES.USER]
    },
    [ROUTES.ABOUT]: { 
        title: 'About', 
        description: 'Learn more About Us',
        requiresAuth: false 
    },
    [ROUTES.NOT_FOUND]: { 
        title: '404 Not Found', 
        description: 'The page you are looking for does not exist.',
        requiresAuth: false 
    },
    [ROUTES.SERVER_ERROR]: { 
        title: '500 Server Error', 
        description: 'An unexpected error occurred on the server.',
        requiresAuth: false 
    },
};