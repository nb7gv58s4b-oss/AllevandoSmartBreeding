
import React from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { QueryClientProvider } from "@tanstack/react-query";
import { getRouter } from "./router";
import { AuthProvider } from "./lib/AuthContext";
import "./index.css";

const router = getRouter();

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Elemento root non trovato");
}

const isLoginPage = window.location.pathname === "/login";

const app = (
  <QueryClientProvider client={router.options.context.queryClient}>
    {isLoginPage ? (
      <RouterProvider router={router} />
    ) : (
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    )}
  </QueryClientProvider>
);

createRoot(rootElement).render(
  <React.StrictMode>
    {app}
  </React.StrictMode>
);
