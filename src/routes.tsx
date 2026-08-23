import {createBrowserRouter} from "react-router-dom";
import CategoriesList from "@/components/categories/CategoriesList.tsx";
import Contacts from "@/components/another/Contacts.tsx";
import ProductPage from "@/components/product/ProductPage.tsx";
import Layout from "@/Layout.tsx";
import CreateCategory from "@/components/categories/CreateCategory.tsx";
import Error from "@/components/another/Error.tsx";
import {LoginPage} from "@/pages/LoginPage.tsx";
import {DashboardPage} from "@/pages/DashboardPage.tsx";
import {RegisterPage} from "@/pages/RegisterPage.tsx";


export  const  routes = createBrowserRouter([
    {
        path: '/',
        element: <Layout/>,
        errorElement: <Error/>,
        children:[
            {
                index:true,
                element: <ProductPage/>
            },
            {
                path: '/categories',
                element: (<><CategoriesList/><CreateCategory/></>)
            },
            {
                path: '/subcategories/:id',
                element: <CategoriesList/>
            },
            {
                path: '/contacts',
                element:  <Contacts/>

            },
            {
                path: '/login',
                element:  <LoginPage/>

            },
            {
                path: '/register',
                element:  <RegisterPage/>

            },
            {
                path: '/dashboard',
                element:  <DashboardPage/>

            },
            // {
            //     path: 'search',
            //     element:  <Search/>
            //
            // }
        ]

    }

])