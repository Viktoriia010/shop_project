import type {CategoryType} from "@/types/CategoryType.ts";
import {useCategories} from "@/hooks/useCategories.ts";
import {useAuth} from "@/hooks/useAuth.ts";
import {useForm} from "react-hook-form";

type CategoryFormData = {
    name: string;
    slug: string;
    image:FileList;
    parentId: number|null;
};

const CreateCategory = () => {
    const { isAuthenticated, isAdmin, isModerator, role } = useAuth();
    const { categories, setCategories } = useCategories();

    const { register, handleSubmit, reset, formState: { errors }, } = useForm<CategoryFormData>({ defaultValues: { name: "", slug: "", parentId: null, }, });


    const URL =
        import.meta.env.VITE_PATH_TO_SERVER +
        import.meta.env.VITE_PATH_TO_API +
        "category";
    console.log({
        isAuthenticated,
        role,
        isAdmin,
        isModerator
    });
    if (!isAuthenticated || (!isAdmin && !isModerator)) {
        return null;
    }

    const onSubmit = async (data: CategoryFormData) => {
        const formData = new FormData();

        formData.append("name", data.name);
        formData.append("slug", data.slug);
        if (data.image?.length > 0) {
            formData.append("image", data.image[0]);
        }
        if (data.parentId !== null) {
            formData.append("parentId", data.parentId.toString());
        }
        try {
            const res = await fetch(URL, { method: "POST", body: formData, });
            const result = await res.json();
            if (!res.ok) {
                throw new Error(JSON.stringify(result));
            }
            setCategories([...categories, result as CategoryType]);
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
                className="w-full max-w-2xl overflow-hidden rounded-xl bg-white shadow-xl  mx-5"
            >
                <div className="bg-[#3f3f3f] px-8 py-6">
                    <h1 className="text-3xl font-bold text-white">
                        Create Category
                    </h1>
                    <p className="mt-1 text-gray-300">
                        Fill in the information below
                    </p>
                </div>

                <div className="space-y-5 p-8">

                    <div>
                        <label className="mb-2 block font-medium text-gray-700">
                            Category Name
                        </label>
                        <input
                            type="text"
                            placeholder="Laptops"
                            {...register("name",
                                { required: "Category name is required", }
                            )}
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-200" />
                        {errors.name && (
                            <p className="mt-1 text-sm text-red-600"> {errors.name.message} </p> )}
                    </div>

                    <div>
                        <label className="mb-2 block font-medium text-gray-700">
                            Slug
                        </label>
                        <input
                            type="text"
                            placeholder="laptops"
                            {...register("slug",
                                { required: "Category slug is required", }
                            )}
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-200"
                        />
                        {errors.slug && (
                            <p className="mt-1 text-sm text-red-600"> {errors.slug.message} </p> )}
                    </div>

                    <div>
                        <label className="mb-2 block font-medium text-gray-700">
                            Parent Id
                        </label>
                        <input
                            type="number"
                            placeholder="Optional"
                            {...register("parentId", {
                                setValueAs: (value) => value === "" ? null : Number(value)
                            })}
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-200"
                        />
                        {errors.parentId && (
                            <p className="mt-1 text-sm text-red-600"> {errors.parentId.message} </p> )}
                    </div>

                    <div>
                        <label className="mb-2 block font-medium text-gray-700">
                            Category Image
                        </label>

                        <input
                            type="file"
                            accept="image/*"
                            {...register("image",
                            )}
                            className="block w-full cursor-pointer rounded-lg border border-gray-300 bg-gray-50 p-3 file:mr-4 file:rounded-md file:border-0 file:bg-red-600 file:px-4 file:py-2 file:text-white hover:file:bg-red-700 "
                        />
                        {errors.image && (
                            <p className="mt-1 text-sm text-red-600"> {errors.image.message} </p> )}
                    </div>

                    <button
                        type="submit"
                        className="w-full rounded-lg bg-red-600 py-3 font-semibold text-white transition hover:bg-red-700 cursor-pointer"
                    >
                        Create Category
                    </button>

                </div>
            </form>
        </div>
    );
};
export default CreateCategory;