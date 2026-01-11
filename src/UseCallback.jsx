import React from 'react'

const UseCallback = () => {
    const [count, setCount] = React.useState(0);
    const increment = React.useCallback(() => {
        setCount((c) => c + 1);
    }, [count]);
    return (
        <div>UseCallback
            <h2>{count}</h2>
            <button className="border border-black px-4 py-2 cursor-pointer shadow-2xl bg-amber-400 rounded" onClick={increment}>Increment</button>
        </div>
    )
}

export default UseCallback