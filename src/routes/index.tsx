import type { RouteObject } from "react-router-dom";
import App from "../App";
import HomePage from "../pages/home/HomePage";
import { ROUTES } from "./routes.config";
import PrivateRoute from "./privateRoute";
import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";

export const routes: RouteObject[] = [
    {
        path: ROUTES.HOME,
        element: <App/>,
        children: [
            { index: true, element: <PrivateRoute><HomePage /></PrivateRoute> },
            { path: ROUTES.ABOUT, element: <div>About Page</div> },
            { path: ROUTES.LOGIN, element: <LoginPage /> },
            { path: ROUTES.REGISTER, element: <RegisterPage /> },
            { path: ROUTES.NOT_FOUND, element: <div>404 Not Found</div> },
            { path: ROUTES.SERVER_ERROR, element: <div>500 Server Error</div> },
        ],
    }
];