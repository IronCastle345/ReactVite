import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AppContextProvider } from './Context/appContext.jsx'
import { RouterProvider } from '@tanstack/react-router'
import { router } from './router/router.jsx'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import './CSS/card.css'
import "./CSS/login.css"

const queryClient = new QueryClient();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppContextProvider>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </AppContextProvider>
  </StrictMode>,
)
