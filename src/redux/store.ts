import {configureStore} from "@reduxjs/toolkit";
import basketSlice from "@/redux/slices/basketSlice.ts";

export const store = configureStore({
    reducer: {
        basket: basketSlice,
    },
});

export type RootState = ReturnType<typeof store.getState>;

