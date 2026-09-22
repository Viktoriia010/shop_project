import type {ProductType} from "@/types/ProductType.ts";

class Product {
    private static readonly path:string = import.meta.env.VITE_PATH_TO_SERVER
        + import.meta.env.VITE_PATH_TO_API
        + "products/";
    public static async GetProductsByCategoryId(id: number):Promise<ProductType[]|null> {
        const response = await fetch(
            Product.path + 'category/'+id
        );
        if (!response.ok) {
            return null;
        }
        return await response.json();
    }
    public static async GetProductById(id: number):Promise<ProductType|null> {
        const response = await fetch(
            Product.path +id
        );
        if (!response.ok) {
            return null;
        }
        return await response.json();
    }
}
export default Product;