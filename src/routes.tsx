import {createBrowserRouter} from "react-router-dom";
import CategoriesList from "@/components/categories/CategoriesList.tsx";
// import Contacts from "@/components/another/Contacts.tsx";
import ProductPage from "@/components/product/ProductPage.tsx";
import Layout from "@/Layout.tsx";
// import CreateCategory from "@/components/categories/CreateCategory.tsx";
import Error from "@/components/another/Error.tsx";
import {DashboardPage} from "@/pages/DashboardPage.tsx";
import CreateCategory from "@/components/categories/CreateCategory.tsx";
import Category from "@/utils/Category.ts";
import CreateProduct from "@/components/product/CreateProduct.tsx";
import {Categories} from "@/components/categories/Categories.tsx";


export  const  routes = createBrowserRouter([
    {
        path: '/',
        element: <Layout/>,
        errorElement: <Error/>,
        children:[
            {
                index:true,
                element: (
                    <>
                        <ProductPage/>
                        <CreateProduct/>
                    </>
                ),
                loader: Category.GetCategoriesTree},

            {
                path: '/categories',
                element: (
                    <>
                        <CategoriesList />
                        <CreateCategory />
                    </>
                ),
                loader: Category.GetCategoriesTree
            },
            // {
            //     path: '/subcategories/:id',
            //     element: <CategoriesList/>
            // },
            {
                path: '/contacts',
                // element:  <Contacts/>
                lazy: async () => {
                    const module = await import(
                        "@/components/another/Contacts.tsx"
                        );

                    return {
                        Component: module.default,
                    };
                },

            },
            // {
            // //     path: '/login',
            // //     element:  <LoginPage/>
            // //
            // // },
            // {
            //     path: '/register',
            //     element:  <RegisterPage/>
            //
            // },
            {
                path: '/dashboard',
                element:  <DashboardPage/>

            },
            {
                path: '/test',
                element:  <Categories/>

            },
            // {
            //     path: 'search',
            //     element:  <Search/>
            //
            // }
        ]

    }

])