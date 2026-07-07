import {type Dispatch, type SetStateAction, useRef, useState} from "react";
import type {FormEvent} from "react";
import type {ProductCardType} from "../types/ProductCardType.ts";

type Props = {
    products: ProductCardType[];
    setFiltered: Dispatch<SetStateAction<ProductCardType[]>>;
};

const SearchForm = ({ products, setFiltered }: Props) =>{
    const [text, setText] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);

    function searchProducts(e: FormEvent<HTMLFormElement>){
        e.preventDefault();

        const value = inputRef.current?.value.trim().toLowerCase();
        if (!value) {
            setFiltered(products);
            setText("");
            return;
        }

        const res = products.filter((product) =>
            product.title.toLowerCase().includes(value)
        );
        if (res.length === 0){
            setText(`Результати пошуку для "${value}". Знайдено товарів 0`);
        }
        else {
            setText("");
        }
        console.log(res);
        setFiltered(res);

    }

    return (
        <div>
        <div className="bg-neutral-700 flex justify-center ">
            <form onSubmit={searchProducts} className="bg-white flex w-full max-w-4xl  rounded-lg m-3 h-10  " >
                <input ref={inputRef} className="p-2 w-full" type="search" name="q" placeholder="Я шукаю..."/>
                <button className="bg-red-600 hover:bg-red-700 cursor-pointer transition-colors duration-300 text-white p-2  rounded-lg text-[15px] "  type="submit">Знайти</button>
            </form>

        </div>
            {text && <p>{text}</p>}
        </div>
    )
}
export default SearchForm;