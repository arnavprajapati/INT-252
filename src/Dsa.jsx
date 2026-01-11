import React, { useState } from 'react'

const Dsa = () => {
    const arr = [34, 67, 23, 89, 12, 90, 45, 78, 56, 11]
    const [updatedArray, setUpdatedArray] = useState([])
    function sortArray() {
        arr.sort((a, b) => a - b)
        setUpdatedArray(arr)
    }
    function reverseArray() {
        arr.reverse()
        setUpdatedArray(arr)
    }
    function removeBelow50() {
        const filteredArr = arr.filter(num => num >= 50)
        setUpdatedArray(filteredArr)
    }
    return (
        <div className='w-full h-full flex flex-col justify-center items-center'>
            <h1>Data Structures and Algorithms</h1>
            <h2>Array Elements:</h2>
            <ul>
                {arr.map((num, index) => (
                    <span key={index}>{num + ' '}</span>
                ))}
            </ul>
            <div>
                <h3>Updated Array</h3>
                <ul>
                    {updatedArray.map((num, index) => (
                        <span key={index}>{num + ' '}</span>
                    ))}
                </ul>
            </div>
            <div className='flex gap-4 mt-4'>
                <button className='border border-black cursor-pointer rounded' onClick={sortArray}>Sort</button>
                <button className='border border-black cursor-pointer rounded' onClick={reverseArray}>Reverse</button>
                <button className='border border-black cursor-pointer rounded' onClick={removeBelow50}>Remove numbers below 50</button>
            </div>
        </div>
    )
}

export default Dsa