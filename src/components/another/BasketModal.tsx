import {useDispatch, useSelector} from "react-redux";
import Modal from "@/components/another/Modal.tsx";
import type {RootState} from "@/redux/store.ts";
import {useEffect, useState} from "react";
import type {ProductType} from "@/types/ProductType.ts";
import Product from "@/utils/Product.ts";
import BasketProduct from "@/components/product/BasketProduct.tsx";
import {clearCart} from "@/redux/slices/basketSlice.ts";
// import type {RootState} from "@reduxjs/toolkit/query";
type BasketModalProps = {
    open: boolean;
    closeModal: () => void;
};

function BasketModal({ open, closeModal }: BasketModalProps) {
    const products = useSelector(
        (state: RootState) => state.basket.products
    );

    const dispatch = useDispatch();

    function clearProductCart() {
        dispatch(
            clearCart()
        );
        setBasketProducts([]);
    }
    const [basketProducts, setBasketProducts] = useState<ProductType[]>([]);



    useEffect(() => {
        const loadProducts = async () => {

            const result = await Promise.all(
                products.map(product =>
                    Product.GetProductById(product.id)
                )
            );

            setBasketProducts(
                result.filter(
                    (product): product is ProductType =>
                        product !== null
                )
            );
        };

        loadProducts();
    }, [products]);

    let totalPrice = 0;

    basketProducts.forEach(product => {
        const basketProduct = products.find(
            item => item.id === product.id
        );

        totalPrice += product.price * (basketProduct?.amount ?? 0);
    });

    return (
        <Modal open={open} closeModal={closeModal}>
            <div className="w-full max-w-3xl rounded-2xl bg-white p-6">

                <div className="mb-5 flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800">
                            Кошик
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Ваші товари
                        </p>
                    </div>
                </div>

                {products.length === 0 ?(
                    <div className="py-10 text-center">
                        <p className="text-gray-500">
                            Кошик порожній
                        </p>
                    </div>
                ) : basketProducts.length === 0 ? (
                    <div className="py-10 text-center">
                        <p className="text-gray-500">
                            Завантаження...
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="max-h-[400px] overflow-y-auto">
                            {basketProducts.map(product => {
                                const basketProduct = products.find(
                                    item => item.id === product.id
                                );

                                return (
                                    <BasketProduct
                                        key={product.id}
                                        product={product}
                                        amount={basketProduct?.amount ?? 0}
                                    />
                                );
                            })}
                        </div>

                        <div className="mt-5 border-t border-gray-200 pt-5">
                            <div className="flex items-center justify-between">
                        <span className="text-lg font-medium text-gray-600">
                            Разом:
                        </span>

                                <span className="text-2xl font-bold text-red-500">
                            {totalPrice} ₴
                        </span>
                            </div>

                            <div className="mt-5 flex gap-3">
                                <button
                                    onClick={clearProductCart}
                                    className="flex-1 rounded-lg border border-gray-300 px-4 py-3 font-medium text-gray-600 transition hover:bg-gray-100 cursor-pointer"
                                >
                                    Очистити кошик
                                </button>

                                <button
                                    className="flex-1 rounded-lg bg-red-500 px-4 py-3 font-medium text-white transition hover:bg-red-600 cursor-pointer"
                                >
                                    Оформити замовлення
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </Modal>
    );
}

export default BasketModal;