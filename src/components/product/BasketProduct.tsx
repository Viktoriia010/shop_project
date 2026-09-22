import type {ProductType} from "@/types/ProductType.ts";
import {useDispatch} from "react-redux";
import {decreaseQuantity, increaseQuantity, removeFromCart} from "@/redux/slices/basketSlice.ts";

type BasketProductProps = {
    product: ProductType;
    amount: number;
};

function BasketProduct({product, amount}: BasketProductProps) {
    const totalPrice = product.price * amount;

    const imageUrl =
        import.meta.env.VITE_PATH_TO_SERVER +
        import.meta.env.VITE_PATH_TO_IMAGE_PRODUCTS +
        "/" +
        (product.images.find(img => img.isPrimary)?.url ??
            product.images[0]?.url);

    const dispatch = useDispatch();

    function increaseProductQuantity() {
        if (amount < product.stockQty) {
            dispatch(increaseQuantity(product.id));
        }

    }
    function removeProductFromCart() {
        dispatch(
            removeFromCart(product.id)
        );
    }
    function decreaseProductQuantity() {
        dispatch(
            decreaseQuantity(product.id)
        );
    }

    const isMaxQuantity = amount >= product.stockQty;

    return (
        <div className="flex items-center gap-4 border-b border-gray-200 py-4">

            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-gray-50 p-2">
                <img
                    src={imageUrl}
                    alt={product.name}
                    className="h-full w-full object-contain"
                />
            </div>

            <div className="min-w-0 flex-1">
                <h3 className="text-sm font-medium text-gray-800 transition-all duration-200 group-hover:whitespace-normal">
                    {product.name}
                </h3>

                <p className="mt-1 text-[12px] text-gray-500">
                    {product.price} ₴ / шт.
                </p>
            </div>

            <div className="flex shrink-0 items-center rounded-lg border border-gray-200 ml-2">
                <button
                    onClick={decreaseProductQuantity}
                    className="flex h-6 w-6 cursor-pointer items-center justify-center text-lg text-gray-600 transition hover:bg-gray-100"
                >
                    −
                </button>

                <span className="flex h-6 w-6 items-center justify-center text-sm font-semibold">
                {amount}
            </span>

                <button
                    onClick={increaseProductQuantity}
                    disabled={isMaxQuantity}
                    className="flex h-6 w-6 cursor-pointer items-center justify-center text-lg text-gray-600 transition hover:bg-gray-100"
                >
                    +
                </button>
            </div>

            <div className="w-24 shrink-0 text-right">
                <p className="font-bold text-gray-900">
                    {totalPrice} ₴
                </p>
            </div>

            <button
                onClick={removeProductFromCart}
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg transition hover:bg-red-50"
            >
                <img
                    src="/delete.svg"
                    alt="Delete"
                    className="h-5 w-5"
                />
            </button>

        </div>
    );
}

export default BasketProduct;