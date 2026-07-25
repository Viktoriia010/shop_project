import {useRef, useState} from "react";
import type {FormEvent} from "react";
import type {CategoryType} from "@/types/CategoryType.ts";
import {findCategories} from "@/components/another/findCategories.ts";

type Props = {
    categories: CategoryType[];
    onSearch: (categories: CategoryType[]) => void;
};

const CategorySearchForm = ({ categories, onSearch  }: Props) =>{
    const [text, setText] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);



    function searchCategories(e: FormEvent<HTMLFormElement>){
        e.preventDefault();

        const value = inputRef.current?.value.trim().toLowerCase() ?? "";
        if (!value) {
            setText("");
            return;
        }
        const results = findCategories(categories, value);

        if (results.length === 0) {
            setText(`Категорію "${value}" не знайдено`);
            onSearch([]);
            return;
        }

        setText("");
        onSearch(results);

    }

    return (
        <div>
            <div className="bg-neutral-700 flex justify-center ">
                <form onSubmit={searchCategories} className="bg-white flex w-full max-w-4xl  rounded-lg m-3 h-10  " >
                    <input ref={inputRef} className="p-2 w-full" type="search" name="q" placeholder="Я шукаю..."/>
                    <button disabled={categories.length === 0} className="bg-red-600 hover:bg-red-700 cursor-pointer transition-colors duration-300 text-white p-2  rounded-lg text-[15px] "  type="submit">Знайти</button>
                </form>

            </div>
            {text && <p>{text}</p>}
        </div>
    )
}
export default CategorySearchForm;