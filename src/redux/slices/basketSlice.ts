import {createSlice, type PayloadAction} from "@reduxjs/toolkit";

type BasketProduct = {
    id: number;
    amount: number;
};

type BasketSliceType = {
    products: BasketProduct[];
}

const initialState: BasketSliceType = {
    products: JSON.parse(localStorage.getItem(`basketProducts`) || "[]")
}
const basketSlice = createSlice({
    name: "basket",
    initialState,
    reducers:{
        addToCart:(state, action: PayloadAction<BasketProduct>) => {
            const product = state.products.find(
                product => product.id === action.payload.id
            );

            if (product) {
                product.amount += action.payload.amount;
            } else {
                state.products.push(action.payload);
            }
            localStorage.setItem("basketProducts", JSON.stringify(state.products));

        },
        removeFromCart:(state, action: PayloadAction<number>)=>{
            const product = state.products.find(
                product => product.id === action.payload
            );

            if (product) {
                state.products = state.products.filter(m => m.id !== product.id);

            }

            localStorage.setItem("basketProducts", JSON.stringify(state.products));
        },
        increaseQuantity:(state, action: PayloadAction<number>)=>{
            const product = state.products.find(
                product => product.id === action.payload
            );

            if (product) {
                product.amount += 1;
            }

            localStorage.setItem("basketProducts", JSON.stringify(state.products));
        },
        decreaseQuantity:(state, action: PayloadAction<number>)=>{
            const product = state.products.find(
                product => product.id === action.payload
            );

            if (product) {
                if(product.amount <= 1){
                    return;
                }
                product.amount -= 1;

            }

            localStorage.setItem("basketProducts", JSON.stringify(state.products));
        },
        clearCart:(state)=>{
            state.products = [];
            localStorage.setItem("basketProducts", JSON.stringify(state.products));
        }
    }

});
export const {
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart
} = basketSlice.actions;
export default basketSlice.reducer;