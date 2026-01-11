import React, { useEffect, useState } from 'react'

const Counter = () => {
    const [count, setCount] = useState(0)
    useEffect(() => {
        if (count > 0) {
            alert(`Count is: ${count}`)
        }
    }, [count])
    return (
        <button
            className="border border-black px-4 py-2 cursor-pointer shadow-2xl bg-amber-400 rounded"
            onClick={() => setCount(count + 1)}
        >
            Count
        </button>
    )
}
export default Counter