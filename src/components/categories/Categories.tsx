import  {categoryStore} from "@/store/categoryStore.ts";
import {useEffect} from "react";

export const Categories = () => {
    const categories = categoryStore((state) => state.categories);
    const loading = categoryStore((state) => state.loading);
    const error = categoryStore((state) => state.error);
    const getCategories =categoryStore((state) => state.getCategories);

    useEffect(()=>{
        getCategories();
    }, []);
    if (loading) {
        return  <>Loading...</>;
    }

    return( <>
        {categories.map((category) =>
            <p key = {category.id} >{category.name} {category.slug}</p>
    )}
    </>
            )

};