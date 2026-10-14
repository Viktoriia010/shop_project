import type {ProductCardType} from "@/types/ProductCardType.ts";
import BasketButton from "../another/BasketButton.tsx";
import type {BasketButtonType} from "@/types/BasketButtonType.ts";
import basketImg from "../../assets/basket.png"
import commentImg from "../../assets/comment.png"
import redHeart from "../../assets/red-heart.png"
import heart from "../../assets/heart.png"
import star from "../../assets/star.svg";
import {useState} from "react";

function ProductCard(props:{product:ProductCardType, isStaff: boolean;}){

    const basket :BasketButtonType = {
        image:basketImg,
    }
    const[liked, setLiked] = useState(() => {
        const selected = JSON.parse(
            localStorage.getItem("selected") || "[]"
        );

        return selected.includes(props.product.id);
    });


    function likeProduct(){
        const selected = JSON.parse(localStorage.getItem(`selected`)||"[]")

        const newLiked = !liked;
        setLiked(newLiked);

        if (newLiked) {
            selected.push(props.product.id);
        } else {
            const updated = selected.filter((id: number) => id !== props.product.id);

            localStorage.setItem("selected", JSON.stringify(updated));
            return;
        }

        localStorage.setItem("selected", JSON.stringify(selected));
    }


    return(<div className="relative flex flex-col rounded-lg border border-gray-200 bg-white p-4 shadow-md transition-shadow hover:shadow-xl">
                <div className="relative flex h-56 items-center justify-center">
                <img  className="max-h-full max-w-full object-contain" src={props.product.image} alt="product"/>
                    {props.isStaff && (
                        <div className="absolute left-3 top-3 z-10">
                        <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium backdrop-blur-sm ${
                                props.product.isActive
                                    ? "border-green-200 bg-green-50/90 text-green-700"
                                    : "border-red-200 bg-red-50/90 text-red-700"
                            }`}
                        >
                            <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                    props.product.isActive
                                        ? "bg-green-500"
                                        : "bg-red-500"
                                }`}
                            />

                            {props.product.isActive ? "Active" : "Inactive"}
                        </span>
                        </div>
                    )}

                <button className="absolute right-2 top-2 p-1 bg-white/70 rounded-md" onClick={likeProduct}>
                    <img className="h-6 w-6 cursor-pointer" src={liked? redHeart:heart} alt="heart"/>
                </button>
                </div>

                    <p className="mt-3 line-clamp-2 text-sm text-gray-800">{props.product.title}</p>
                    <div  className="mt-2 flex gap-2 text-sm">
                        <div className="flex justify-center items-center gap-1 cursor-pointer">
                            {Array.from({ length: 5 }).map((_, index) => (
                                <img
                                    key={index}
                                    src={star}
                                    alt="star"
                                    className={`w-2.5 h-2.5 ${
                                        index < Math.floor(props.product.rating)
                                            ? "brightness-100"
                                            : "opacity-30"
                                    }`}
                                />
                            ))}

                        </div>

                        <span >{props.product.rating}</span>
                        <div className="flex items-center gap-1 cursor-pointer hover:opacity-40 transition-opacity duration-300 ">
                            <img className="h-4 w-4" alt="comment" src={commentImg}/>
                            <span className="text-gray-500  ">{props.product.reviewsNumber}</span>
                        </div>

                    </div>

                    <div className="mt-auto flex items-end justify-between pt-4">

                        <div className="flex flex-col min-h-10 justify-center">
                            {props.product.discountPercent > 0 ? (
                                <>
                                <span className="text-sm text-gray-400 line-through">
                                  {props.product.price} ₴
                                </span>

                                <span className="text-lg font-bold text-red-500">
                                  {Math.round(
                                      props.product.price -
                                      (props.product.price * props.product.discountPercent) / 100
                                  )} ₴
                                </span>
                                </>
                                ) : (
                                <span className="text-lg font-bold">
                                {props.product.price} ₴
                                </span>
                            )}
                        </div>

                        <BasketButton btn={basket} productId={props.product.id} />
                    </div>
    </div>

   )
}
export default ProductCard;