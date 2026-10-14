import type {ProductType} from "@/types/ProductType.ts";
import type {ProductCardType} from "@/types/ProductCardType.ts";


export const mapProductToCard = (product: ProductType): ProductCardType => ({
    id: product.id,
    title: product.name,
    image: import.meta.env.VITE_PATH_TO_SERVER+
        import.meta.env.VITE_PATH_TO_IMAGE_PRODUCTS+'/'+(product.images?.find(img => img.isPrimary)?.url ?? product.images?.[0]?.url),
    price: product.price,
    discountPercent: 0,
    liked: false,
    rating: 0,
    reviewsNumber: 0,
    isActive: product.isActive,
});
