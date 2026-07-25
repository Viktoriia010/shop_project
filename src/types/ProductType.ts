export type ProductType = {
    id: number;
    name: string;
    description: string | null;
    price: number;
    stockQty: number;
    isActive: boolean;
    categoryId: number;
    images: ProductImageType[];
}


export type ProductImageType = {
    id: number;
    url: string;
    isPrimary: boolean;
}