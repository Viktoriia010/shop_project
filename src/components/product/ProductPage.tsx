import SearchForm from "@/components/another/SearchForm.tsx";
import ProductCard from "@/components/product/ProductCard.tsx";
import {useProducts} from "@/hooks/useProducts.ts";
import {useState} from "react";
import type {ProductCardType} from "@/types/ProductCardType.ts";

const ProductPage = () => {
    const  {products} = useProducts();
    const [filtered, setFiltered] = useState<ProductCardType[]>(products);
    return( <div>

        <SearchForm
            products={products}
            setFiltered={setFiltered}
        />
        {/*<Menu/>*/}

        <div className="grid grid-cols-1 gap-1 p-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 ">
            {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    </div>)
}
export default ProductPage;