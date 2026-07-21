import { useContext } from "react";
import {CategoriesContext, type CategoriesContextType} from "@/context/CategoriesContext.tsx";

export const useCategories = (): CategoriesContextType => {
    const context = useContext(CategoriesContext);

    if (!context) {
        throw new Error("useCategories must be used inside CategoriesProvider");
    }

    return context;
};
