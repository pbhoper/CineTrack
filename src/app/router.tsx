import { createRootRoute, createRoute, createRouter } from "@tanstack/react-router";
import AppLayout from "../components/layout/AppLayout";
import { CatalogPage } from "../pages/CatalogPage.tsx";
import { FavoritesPage } from "../pages/FavoritesPage.tsx";
import { WatchedPage } from "../pages/WatchedPage.tsx";
import { WatchlistPage } from "../pages/WatchlistPage.tsx";

const rootRoute = createRootRoute({
  component: AppLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: CatalogPage
})

const favoritesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/favorites',
  component: FavoritesPage
})

const watchlistRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/watchlist',
  component: WatchlistPage
})

const watchedRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/watched',
  component: WatchedPage
})

const routeTree = rootRoute.addChildren([indexRoute, favoritesRoute, watchlistRoute, watchedRoute])

export const router = createRouter({
  routeTree,
})