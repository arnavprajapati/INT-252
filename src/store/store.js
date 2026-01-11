import { configureStore } from "@reduxjs/toolkit";
import counterSlice from './reducer/counterSlice'
import productSlice from './reducer/productsSlice'
import cartSlice from './reducer/cartSlice'
import taskSlice from './reducer/taskSlice'

const store = configureStore({
    reducer: {
        counter: counterSlice,
        products: productSlice,
        cart: cartSlice,
        task: taskSlice
    }
})

export default store