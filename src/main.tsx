//import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {ProductsProvider} from "./context/ProductsProvider.tsx";
import {CategoriesProvider} from "@/context/CategoriesProvider.tsx";
import {AuthProvider} from "@/context/AuthProvider.tsx";
// import {RouterProvider} from "react-router";
// import {routes} from "@/routes.tsx";
// import Menu from "@/components/Menu.tsx";
// import Menu from "@/components/Menu.tsx";

createRoot(document.getElementById('root')!).render(
    //<StrictMode>
    <ProductsProvider>
        <CategoriesProvider>
            <AuthProvider>
    <App />
    {/*    <Menu/>*/}
            </AuthProvider>
        </CategoriesProvider>

    </ProductsProvider>
  //</StrictMode>,
)
