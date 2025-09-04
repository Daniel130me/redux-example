import { createSlice } from "@reduxjs/toolkit"

const numberSlice = createSlice({
    name:"number",
    initialState: {
        value: 0
    },
    reducers: {
        generate: (state,action) => {
            state.value = action.payload
        }
    }
})

export const { generate } = numberSlice.actions

export default numberSlice.reducer