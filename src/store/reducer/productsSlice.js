import { createSlice } from "@reduxjs/toolkit"
import productData from '../../../poducts.json'

const productsSlice = createSlice({
    name: 'product',
    initialState: productData,
    reducers: {}
})

export default productsSlice.reducer