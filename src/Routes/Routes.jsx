import { createBrowserRouter, Navigate } from "react-router-dom";
import AppRootLayout from "../Layout/AppRootLayout.tsx";
import HomePage from "../Pages/HomePage.tsx";
import AboutPage from "../Pages/AboutPage.tsx";
import ServicesPage from "../Pages/ServicesPage.tsx";
import ServiceDetailPage from "../Pages/ServiceDetailPage.tsx";
import IndustriesPage from "../Pages/IndustriesPage.tsx";
import ProjectsPage from "../Pages/ProjectsPage.tsx";
import ContactPage from "../Pages/ContactPage.tsx";
import PolicyPage from "../Pages/PolicyPage.tsx";
import VadodaraWebsiteDevelopmentPage from "../Pages/VadodaraWebsiteDevelopmentPage.tsx";
import BlogPage from "../Pages/BlogPage.tsx";
import BlogPostPage from "../Pages/BlogPostPage.tsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppRootLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "about",
        element: <AboutPage />,
      },
      {
        path: "services",
        element: <ServicesPage />,
      },
      {
        path: "services/:slug",
        element: <ServiceDetailPage />,
      },
      {
        path: "industries",
        element: <IndustriesPage />,
      },
      {
        path: "projects",
        element: <ProjectsPage />,
      },
      {
        path: "contact",
        element: <ContactPage />,
      },
      {
        path: "website-development-company-in-vadodara",
        element: <VadodaraWebsiteDevelopmentPage />,
      },
      {
        path: "blog",
        element: <BlogPage />,
      },
      {
        path: "blog/:slug",
        element: <BlogPostPage />,
      },
      {
        path: "privacy-policy",
        element: <PolicyPage slug="privacy-policy" />,
      },
      {
        path: "terms-and-conditions",
        element: <PolicyPage slug="terms-and-conditions" />,
      },
      {
        path: "refund-policy",
        element: <PolicyPage slug="refund-policy" />,
      },
      {
        path: "cookie-policy",
        element: <PolicyPage slug="cookie-policy" />,
      },
      {
        path: "disclaimer",
        element: <PolicyPage slug="disclaimer" />,
      },
      // Legacy route & SEO redirects
      {
        path: "home",
        element: <Navigate to="/" replace />,
      },
      {
        path: "vadodara",
        element: <Navigate to="/website-development-company-in-vadodara" replace />,
      },
      {
        path: "location/vadodara",
        element: <Navigate to="/website-development-company-in-vadodara" replace />,
      },
      {
        path: "locations/vadodara",
        element: <Navigate to="/website-development-company-in-vadodara" replace />,
      },
      {
        path: "website-development-agency-in-vadodara",
        element: <Navigate to="/website-development-company-in-vadodara" replace />,
      },
      {
        path: "service",
        element: <Navigate to="/services" replace />,
      },
      {
        path: "service/service-details",
        element: <Navigate to="/services" replace />,
      },
      {
        path: "terms-conditions",
        element: <Navigate to="/terms-and-conditions" replace />,
      },
      {
        path: "*",
        element: <Navigate to="/" replace />,
      },
    ],
  },
]);
