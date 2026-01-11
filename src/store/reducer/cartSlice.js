import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    cart: []
}

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addCart (state, actions) {
            const isAlreadyCart = state.cart.find((elem) => elem.id === actions.payload.id)
            if(!isAlreadyCart) {
                state.cart.push(actions.payload)
            }
        },
        removeCart (state, actions) {
            const removeItem = state.cart.filter((elem) => elem.id !== actions.payload.id)
            state.cart = removeItem
        },
        clearCart (state, actions) {
            state.cart = []
        }
    }
})

export const { addCart, removeCart, clearCart } = cartSlice.actions
export default cartSlice.reducer