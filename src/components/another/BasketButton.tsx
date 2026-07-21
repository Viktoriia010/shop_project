import type {BasketButtonType} from "@/types/BasketButtonType.ts";

type BasketProduct = {
    id: number;
    amount: number;
};

function BasketButton(props:{btn:BasketButtonType, productId: number;}) {

    function addToBasket(){
        const basketProducts : BasketProduct[] = JSON.parse(localStorage.getItem(`basketProducts`)||"[]")
        const obj = basketProducts.find(product => product.id === props.productId);
        if(obj){
            obj.amount +=1;
        }
        else{
            basketProducts.push({id: props.productId, amount: 1 });
        }

        localStorage.setItem("basketProducts", JSON.stringify(basketProducts));
    }

    return(    <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-600 hover:bg-red-400 transition-colors duration-300 cursor-pointer"
    onClick={addToBasket}>
        <img className="h-7 w-7 invert" src={props.btn.image} alt="basket" />
    </button>)
}
export default BasketButton;