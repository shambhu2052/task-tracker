import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import PageNotFound from "../Components/PageNotFound";
const HomePage = lazy(() => import("../page/HomePage"));

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Suspense fallback={<div>Loading...</div>}>
        <HomePage />
      </Suspense>
    ),
    index: true,
  },
  {
    path: "*",
    element: <PageNotFound />,
  },
]);
