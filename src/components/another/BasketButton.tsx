import type {BasketButtonType} from "@/types/BasketButtonType.ts";
import {useDispatch} from "react-redux";
import {addToCart} from "@/redux/slices/basketSlice.ts";

function BasketButton(props:{btn:BasketButtonType, productId: number;}) {

    const dispatch = useDispatch();

    function addToBasket() {
        dispatch(
            addToCart({
                id: props.productId,
                amount: 1,
            })
        );
    }

    return(    <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-600 hover:bg-red-400 transition-colors duration-300 cursor-pointer"
    onClick={addToBasket}>
        <img className="h-7 w-7 invert" src={props.btn.image} alt="basket" />
    </button>)
}
export default BasketButton;