import { useState} from "react";
// import { useLoaderData } from "react-router-dom";
import type { CategoryType } from "@/types/CategoryType";
import Category from "@/components/categories/Categoty.tsx";
// import {useCategories} from "@/hooks/useCategories.ts";
import type {ProductType} from "@/types/ProductType.ts";
import ProductCard from "@/components/product/ProductCard.tsx";
import {mapProductToCard} from "@/components/product/mapProductToCard.ts";
import CategorySearchForm from "@/components/categories/CategorySearchForm.tsx";
import Pagination from "@/components/another/Pagination.tsx";
import {useLoaderData} from "react-router-dom";
import {useAuth} from "@/hooks/useAuth.ts";

const CategoriesList = () => {
    const categories = useLoaderData() as CategoryType[];
    const { isAdmin, isModerator } = useAuth();

    const [currentCategories, setCurrentCategories] = useState<CategoryType[]>(categories);
    const [products, setProducts] = useState<ProductType[]>([]);
    const [pageName, setPageName] = useState("Categories");
    const [searchResults, setSearchResults] = useState<CategoryType[]>([]);
    const [currentPage, setCurrentPage] = useState(1);

    const itemsPerPage = 8;
    const totalPages = Math.ceil(currentCategories.length / itemsPerPage);

    const paginatedCategories = currentCategories.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const handleCategoryClick = async (category: CategoryType) => {
        setCurrentPage(1);
        setSearchResults([]);
        setPageName(category.name);
        if (category.children.length > 0) {
            setCurrentCategories(category.children);
            return;
        }
        const endpoint = isAdmin || isModerator
                ? `products/category/${category.id}`
                : `products/category/${category.id}/active`;

        const response = await fetch(
            `${import.meta.env.VITE_PATH_TO_SERVER}${import.meta.env.VITE_PATH_TO_API}${endpoint}`
        );
        const data: ProductType[] = await response.json();

        setProducts(data);
        setCurrentCategories([]);
    };

    if (currentCategories.length === 0 && products.length === 0  &&
        searchResults.length === 0) {
        return (
            <p className="text-center text-gray-500 text-lg mt-10">
                List is empty
            </p>
        );
    }

    return (
        <div>
            <CategorySearchForm
                categories={categories}
                onSearch={setSearchResults}
            />

        <div className="mx-auto max-w-7xl p-6">

            <h1 className="mb-6 text-3xl font-bold">
                {pageName}
            </h1>
            {searchResults.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {searchResults.map(category => (
                        <Category
                            key={category.id}
                            category={category}
                            onClick={handleCategoryClick}
                        />
                    ))}
                </div>
            ) : currentCategories.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {paginatedCategories.map(category => (
                        <Category
                            key={category.id}
                            category={category}
                            onClick={handleCategoryClick}
                        />
                    ))}
                </div>
            ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {products.map(product => (
                        <ProductCard
                            key={product.id}
                            product={mapProductToCard(product)}
                            isStaff={isAdmin || isModerator}
                        />
                    ))}
                </div>
            )}
        </div>
            {searchResults.length === 0 &&
                currentCategories.length > itemsPerPage && (
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                    />
                )}
        </div>
    );
};

export default CategoriesList;