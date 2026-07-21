import { createContext } from "react";
import type {CategoryType} from "@/types/CategoryType.ts";

export type CategoriesContextType = {
    categories: CategoryType[];
    setCategories: (categories: CategoryType[]) => void;
};

export const CategoriesContext =
    createContext<CategoriesContextType | null>(null);