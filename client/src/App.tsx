import { createBrowserRouter, RouterProvider } from "react-router-dom";
import RootLayout from "./components/layout/RootLayout";
import Home from "./pages/Home";
import WorkPage from "./pages/WorkPage";
import ProjectDetails from "./pages/ProjectDetails";
import ServicesPage from "./pages/ServicesPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import NotFound from "./pages/NotFound";

/**
 * Nested routing: one shared layout (pill nav, scroll progress, footer,
 * chatbot, back-to-top) with child routes.
 *
 * Routes: / (home), /work, /work/:slug (7 real projects),
 * /services, /about, /contact, * (404).
 */
const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "work", element: <WorkPage /> },
      { path: "work/:slug", element: <ProjectDetails /> },
      { path: "services", element: <ServicesPage /> },
      { path: "about", element: <AboutPage /> },
      { path: "contact", element: <ContactPage /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
