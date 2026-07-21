import { useState, type ReactNode } from "react";
import type {CategoryType} from "@/types/CategoryType.ts";
import { CategoriesContext } from "./CategoriesContext";

export const CategoriesProvider = ({ children }: { children: ReactNode }) => {
    const [categories, setCategories] = useState<CategoryType[]>([]);

    return (
        <CategoriesContext.Provider value={{ categories, setCategories }}>
            {children}
        </CategoriesContext.Provider>
    );
};