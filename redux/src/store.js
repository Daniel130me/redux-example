import { configureStore } from "@reduxjs/toolkit";
import numberSlice from "./numberSlice.js"

const Store = configureStore({
    reducer: {
        number: numberSlice
    }
})

export default Store