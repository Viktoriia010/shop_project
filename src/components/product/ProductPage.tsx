
import SearchForm from "@/components/another/SearchForm.tsx";
import ProductCard from "@/components/product/ProductCard.tsx";
import { useProducts } from "@/hooks/useProducts.ts";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth.ts";
import { mapProductToCard } from "@/components/product/mapProductToCard.ts";

const ProductPage = () => {
    const { products } = useProducts();
    const { isAdmin, isModerator } = useAuth();

    const isStaff = isAdmin || isModerator;

    const cardProducts = products.map(mapProductToCard);

    const [search, setSearch] = useState("");

    const filtered = cardProducts.filter((product) =>
        product?.title?.toLowerCase().includes((search || "").toLowerCase())
    );

    return (
        <div>
            <SearchForm
                products={cardProducts}
                onSearch={setSearch}
            />

            <div className="grid grid-cols-1 gap-1 p-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {filtered.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        isStaff={isStaff}
                    />
                ))}
            </div>
        </div>
    );
};

export default ProductPage;