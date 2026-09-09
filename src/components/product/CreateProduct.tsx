
import { useProducts } from "@/hooks/useProducts";
import type { ProductCardType } from "@/types/ProductCardType";
import { useAuth } from "@/hooks/useAuth.ts";
import { useForm } from "react-hook-form";
import type {CategoryType} from "@/types/CategoryType.ts";
import {useLoaderData} from "react-router-dom";

type CreateProductFormData = {
    name: string;
    description: string | null;
    price: number;
    stockQty: number;
    isActive: boolean;
    categoryId: number;
    images: FileList;
};

const CreateProduct = () => {
    const categories = useLoaderData() as CategoryType[];
    const URL =
        import.meta.env.VITE_PATH_TO_SERVER +
        import.meta.env.VITE_PATH_TO_API +
        "products";

    const { isAuthenticated, isAdmin, isModerator } = useAuth();
    const { products, setProducts } = useProducts();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<CreateProductFormData>({
        defaultValues: {
            name: "",
            description: "",
            price: 0,
            stockQty: 0,
            isActive: true,
            categoryId: 1,
        },
    });

    if (!isAuthenticated || (!isAdmin && !isModerator)) {
        return null;
    }

    const flattenCategories = (categories: CategoryType[]): CategoryType[] => {
        return categories.flatMap(category => [
            category,
            ...flattenCategories(category.children ?? [])
        ]);
    };
    const allCategories = flattenCategories(categories);

    const onSubmit = async (data: CreateProductFormData) => {
        const formData = new FormData();

        formData.append("name", data.name);
        formData.append("description", data.description ?? "");
        formData.append("price", data.price.toString());
        formData.append("stockQty", data.stockQty.toString());
        formData.append("isActive", data.isActive.toString());
        formData.append("categoryId", data.categoryId.toString());

        if (data.images?.length > 0) {
            Array.from(data.images).forEach((image) => {
                formData.append("images", image);
            });
        }

        try {
            const res = await fetch(URL, {
                method: "POST",
                body: formData,
            });

            const result = await res.json();

            if (!res.ok) {
                throw new Error(JSON.stringify(result));
            }

            setProducts([...products, result as ProductCardType]);

            console.log(result);
            reset();
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center py-10">
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="w-full max-w-2xl overflow-hidden rounded-xl bg-white shadow-xl mx-5"
            >
                <div className="bg-[#3f3f3f] px-8 py-6">
                    <h1 className="text-3xl font-bold text-white">
                        Create Product
                    </h1>
                    <p className="mt-1 text-gray-300">
                        Fill in the information below
                    </p>
                </div>

                <div className="space-y-5 p-8">

                    <div>
                        <label className="mb-2 block font-medium text-gray-700">
                            Product Name
                        </label>

                        <input
                            type="text"
                            placeholder="iPhone 15"
                            {...register("name", {
                                required: "Product name is required",
                            })}
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-200"
                        />

                        {errors.name && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.name.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-2 block font-medium text-gray-700">
                            Description
                        </label>

                        <textarea
                            placeholder="Enter product description"
                            rows={4}
                            {...register("description")}
                            className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-200"
                        />

                        {errors.description && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.description.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-2 block font-medium text-gray-700">
                            Price
                        </label>

                        <input
                            type="number"
                            placeholder="0"
                            min="0"
                            step="0.01"
                            {...register("price", {
                                required: "Price is required",
                                valueAsNumber: true,
                                min: {
                                    value: 0,
                                    message: "Price cannot be negative",
                                },
                            })}
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-200"
                        />

                        {errors.price && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.price.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-2 block font-medium text-gray-700">
                            Quantity
                        </label>

                        <input
                            type="number"
                            placeholder="0"
                            min="0"
                            {...register("stockQty", {
                                required: "Quantity is required",
                                valueAsNumber: true,
                                min: {
                                    value: 0,
                                    message: "Quantity cannot be negative",
                                },
                            })}
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-200"
                        />

                        {errors.stockQty && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.stockQty.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-2 block font-medium text-gray-700">
                            Category
                        </label>

                        <select
                            {...register("categoryId", {
                                required: "Category Id is required",
                                valueAsNumber: true,
                            })}
                            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-200"
                        >
                            {allCategories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                        {errors.categoryId && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.categoryId.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-2 block font-medium text-gray-700">
                            Product Images
                        </label>

                        <input
                            type="file"
                            multiple
                            accept="image/*"
                            {...register("images")}
                            className="block w-full cursor-pointer rounded-lg border border-gray-300 bg-gray-50 p-3 file:mr-4 file:rounded-md file:border-0 file:bg-red-600 file:px-4 file:py-2 file:text-white hover:file:bg-red-700"
                        />

                        {errors.images && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.images.message}
                            </p>
                        )}
                    </div>

                    <div className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            {...register("isActive")}
                            id="is_active"
                            className="h-4 w-4 cursor-pointer accent-red-600"
                        />

                        <label
                            htmlFor="is_active"
                            className="cursor-pointer font-medium text-gray-700"
                        >
                            Active product
                        </label>
                    </div>

                    <button
                        type="submit"
                        className="w-full cursor-pointer rounded-lg bg-red-600 py-3 font-semibold text-white transition hover:bg-red-700"
                    >
                        Create Product
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreateProduct;
