import React, { act, useReducer } from 'react'

const UseReducer = () => {
    const products = [
        { id: 1, name: "Product1" },
        { id: 2, name: "Product2" },
        { id: 3, name: "Product3" }
    ]

    const initialState = {
        cart: []
    }

    const cartReducer = (state, action) => {
        switch (action.type) {
            case 'ADD_CART':
                const findDuplicateProduct = state.cart.find((item) => item.id === action.payload.id)
                if (findDuplicateProduct) {
                    return state; 
                }
                return {
                    ...state,
                    cart: [...state.cart, action.payload]
                }
            case 'REMOVE_CART':
                return {
                    ...state,
                    cart: state.cart.filter((item) => item.id !== action.payload)
                }
            case 'CLEAR_CART':
                return {
                    ...state,
                    cart: []
                }
        }
    }

    const [state, dispatch] = useReducer(cartReducer, initialState)

    return (
        <div>

            <div>
                {
                    state.cart.map((products) => {
                        return <div className='flex gap-2.5' key={products.id}>
                            <li>{products.name}</li>
                            <button className='border border-black cursor-pointer' onClick={() => dispatch({ type: 'REMOVE_CART', payload: products.id })}>Remove Item</button>
                        </div>
                    })
                }
            </div>

            <div className='flex gap-3'>
                {
                    products.map((products) => {
                        return <button className='border cursor-pointer border-black' key={products.id} onClick={() => {
                            dispatch({ type: 'ADD_CART', payload: products })
                        }}>{products.name}</button>
                    })
                }
                <button className='cursor-pointer' onClick={() => dispatch({ type: 'CLEAR_CART' })}>Clear Cart</button>
            </div>
        </div>
    )
}

export default UseReducer