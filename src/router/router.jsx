import {
    RouterProvider,
    Router,
    Route,
    RootRoute,
    Outlet,
} from "@tanstack/react-router";

import { Login } from "../components/Login";
import { Profile } from "../components/Profile";
import '../CSS/card.css'
import "../CSS/login.css"


// Ruta raíz (layout)
const rootRoute = new RootRoute({
    component: () => (
        <div>
            <Outlet />
        </div>
    ),
});

// Rutas hijas
const loginRoute = new Route({
    getParentRoute: () => rootRoute,
    path: "/login",
    component: Login,
});

const AlternateloginRoute = new Route({
    getParentRoute: () => rootRoute,
    path: "/",
    component: Login,
});

const profileRoute = new Route({
    getParentRoute: () => rootRoute,
    path: "/profile",
    component: Profile,
});

// Creamos el árbol de rutas
const routeTree = rootRoute.addChildren([loginRoute, profileRoute, AlternateloginRoute]);

// Creamos el router
export const router = new Router({ routeTree });
