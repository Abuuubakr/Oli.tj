import { configureStore } from "@reduxjs/toolkit";
import Products from "../reducers/Products";


export const store = configureStore({
    reducer : {
        data : Products,
    }
})