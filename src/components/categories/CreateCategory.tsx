import { useState } from "react";
import type {SubmitEvent} from "react";
import type {CategoryType} from "@/types/CategoryType.ts";
import {useCategories} from "@/hooks/useCategories.ts";

const CreateCategory = () => {
    const { categories, setCategories } = useCategories();

    const [name, setName] = useState("");
    const [slug, setSlug] = useState("");
    const [image, setImage] = useState<File | null>(null);
    const [parentId, setParentId] = useState<number|null>(null);


    const URL =
        import.meta.env.VITE_PATH_TO_SERVER +
        import.meta.env.VITE_PATH_TO_API +
        "category";


    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();


        const formData = new FormData();

        formData.append("name", name);
        formData.append("slug", slug);

        if (image) {
            formData.append("image", image);
        }

        if (parentId !== null) {
            formData.append("parentId", parentId.toString());
        }

        fetch(URL, {
            method: "POST",
            body: formData,
        })
            .then(async (res) => {
            const data = await res.json();

            if (!res.ok) {
                throw new Error(JSON.stringify(data));
            }

            return data;
        })
            .then((data: CategoryType) => {
                setCategories([...categories, data]);
                console.log(data);
                setName("");
                setSlug("");
                setImage(null);
                setParentId(null);
            })
            .catch((err) => console.error(err));
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center py-10">
            <form
                onSubmit={handleSubmit}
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
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Laptops"
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-200"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block font-medium text-gray-700">
                            Slug
                        </label>
                        <input
                            type="text"
                            value={slug}
                            onChange={(e) => setSlug(e.target.value)}
                            placeholder="laptops"
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-200"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block font-medium text-gray-700">
                            Parent Id
                        </label>
                        <input
                            type="number"
                            value={parentId ?? ""}
                            onChange={(e) =>
                                setParentId(
                                    e.target.value === ""
                                        ? null
                                        : Number(e.target.value)
                                )
                            }
                            placeholder="Optional"
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-200"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block font-medium text-gray-700">
                            Category Image
                        </label>

                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                                if (e.target.files) {
                                    setImage(e.target.files[0]);
                                }
                            }}
                            className="block w-full cursor-pointer rounded-lg border border-gray-300 bg-gray-50 p-3 file:mr-4 file:rounded-md file:border-0 file:bg-red-600 file:px-4 file:py-2 file:text-white hover:file:bg-red-700 "
                        />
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