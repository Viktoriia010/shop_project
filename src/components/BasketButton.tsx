import type {BasketButtonType} from "../types/BasketButtonType.ts";

function BasketButton(props:{btn:BasketButtonType}) {

    return(    <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-600 hover:bg-red-400 transition-colors duration-300 cursor-pointer">
        <img className="h-7 w-7 invert" src={props.btn.image} alt="basket" />
    </button>)
}
export default BasketButton;