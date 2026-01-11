import React, { useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrease, increase } from './store/reducer/counterSlice'
import { addCart, clearCart, removeCart } from './store/reducer/cartSlice'
import { addTask, removeTask } from './store/reducer/taskSlice'

const Redux = () => {
    const dispatch = useDispatch()
    const counter = useSelector((state) => state.counter.count)
    const products = useSelector((state) => state.products)
    const cart = useSelector((state) => state.cart.cart)
    const task = useSelector((state) => state.task.task)
    console.log(products);
    const taskRef = useRef(null)
    return (
        <div className='flex flex-col gap-2 justify-center items-center'>
            <div className='flex flex-col gap-2 justify-center items-center'>
                <p className='underline'>CounterRedux</p>
                <p>Count: {counter}</p>
                <div className='flex gap-4'>
                    <button className='cursor-pointer border-2 border-black px-3' onClick={() => dispatch(increase())}>Increment</button>
                    <button className='cursor-pointer border-2 border-black px-3' onClick={() => dispatch(decrease())}>Decrement</button>
                </div>
            </div>
            <div className='flex flex-col gap-2 justify-center items-center'>
                <p className='underline'>ProductRedux</p>
                <div className='flex flex-col gap-2'>
                    <p>Cart: </p>
                    {
                        cart.map((elem) => {
                            return (
                                <div className='flex gap-3'>
                                    <p>{elem.name}</p>
                                    <button className='border-2 border-black px-2.5 cursor-pointer' onClick={() => dispatch(removeCart(elem))}>Remove</button>
                                </div>
                            )
                        })
                    }
                </div>
                <div className='flex gap-3'>
                    <p>All Products List: </p>
                    {
                        products.map((elem) => {
                            return (
                                <button key={elem.id} className='cursor-pointer border-2 border-black px-3' onClick={() => dispatch(addCart(elem))}>{elem.name}</button>
                            )
                        })
                    }
                </div>
                <div>
                    <button className='border-2 border-black cursor-pointer px-2.5' onClick={() => dispatch(clearCart())}>Clear Cart</button>
                </div>
            </div>
            <div className='flex flex-col gap-2 justify-center items-center'>
                <p className='underline'>TaskManagerRedux</p>
                <div className='flex flex-col gap-4'>
                    <p>TaskManager: </p>
                    <div className='flex gap-2.5'>
                        <input type="text" ref={taskRef} className='border-2 border-black' required />
                        <button onClick={() => {
                            dispatch(addTask(taskRef.current.value))
                            taskRef.current.value = ''
                        }}>Add Task</button>
                    </div>
                    <div className='flex flex-col gap-3.5'>
                        {
                            task.map((elem, index) => {
                                return (
                                    <div className='flex gap-2' key={index}>
                                        <p>{elem}</p>
                                        <button className='cursor-pointer border-2 border-black px-1.5' onClick={() => dispatch(removeTask(elem))}>Remove Task</button>
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Redux