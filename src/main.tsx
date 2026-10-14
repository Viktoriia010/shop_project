//import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {ProductsProvider} from "./context/ProductsProvider.tsx";
import {CategoriesProvider} from "@/context/CategoriesProvider.tsx";
import {AuthProvider} from "@/context/AuthProvider.tsx";
import {Provider} from "react-redux";
import {store} from "@/redux/store.ts";


createRoot(document.getElementById('root')!).render(
    <Provider store = {store}>
        <AuthProvider>

    <ProductsProvider>
        <CategoriesProvider>
                <App />

        </CategoriesProvider>
    </ProductsProvider>
            </AuthProvider>

    </Provider>
)
