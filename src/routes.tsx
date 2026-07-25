import {createBrowserRouter} from "react-router";
import CategoriesList from "@/components/categories/CategoriesList.tsx";
import Contacts from "@/components/another/Contacts.tsx";
import ProductPage from "@/components/product/ProductPage.tsx";
import Layout from "@/Layout.tsx";
import CreateCategory from "@/components/categories/CreateCategory.tsx";


export  const  routes = createBrowserRouter([
    {
        path: '/',
        element: <Layout/>,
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
            // {
            //     path: 'search',
            //     element:  <Search/>
            //
            // }
        ]

    }

])