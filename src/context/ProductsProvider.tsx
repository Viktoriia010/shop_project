import { useEffect, useState, type ReactNode } from "react";
import { ProductsContext } from "./ProductsContext";
import type { ProductType } from "@/types/ProductType.ts";
import { useAuth } from "@/hooks/useAuth.ts";

export const ProductsProvider = ({ children }: { children: ReactNode }) => {
    const [products, setProducts] = useState<ProductType[]>([]);

    const { isAdmin, isModerator } = useAuth();

    const isStaff = isAdmin || isModerator;

    useEffect(() => {
        const loadProducts = async () => {
            try {
                const endpoint = isStaff
                    ? "products"
                    : "products/active";

                const response = await fetch(
                    `${import.meta.env.VITE_PATH_TO_SERVER}${import.meta.env.VITE_PATH_TO_API}${endpoint}`
                );

                if (!response.ok) {
                    throw new Error("Failed to load products");
                }

                const data: ProductType[] = await response.json();

                setProducts(data);
            } catch (error) {
                console.error("Failed to load products:", error);
            }
        };

        loadProducts();
    }, [isStaff]);

    return (
        <ProductsContext.Provider value={{ products, setProducts }}>
            {children}
        </ProductsContext.Provider>
    );
};