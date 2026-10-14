import ProductCard from "./ProductCard.tsx";
import { useProducts } from "@/hooks/useProducts.ts";
import {mapProductToCard} from "@/components/product/mapProductToCard.ts";
import {useAuth} from "@/hooks/useAuth.ts";

const ProductsList = () => {
    const { products } = useProducts();
    const { isAdmin, isModerator } = useAuth();

    const isStaff = isAdmin || isModerator;

    if (products.length === 0) {
        return (
            <div className="p-8 text-center text-gray-500">
                Список товарів порожній
            </div>
        );
    }

    const cardProducts = products.map(mapProductToCard);

    return (
        <div className="flex flex-wrap gap-6 p-8 justify-center">
            {cardProducts.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    isStaff={isStaff}
                />
            ))}
        </div>
    );
};

export default ProductsList;