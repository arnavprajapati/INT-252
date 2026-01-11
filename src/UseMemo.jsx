import React from 'react'

const UseMemo = () => {
    const [number, setNumber] = React.useState(0);
    const double = React.useMemo(() => {
        console.log("Calculating double...");
        return number * 2;
    }, [number]);
    return (
        <div>UseMemo
            <h2>Double: {double}</h2>
            <button className="border border-black px-4 py-2 cursor-pointer shadow-2xl bg-amber-400 rounded" onClick={() => setNumber(number + 1)}>Increment</button>
        </div>
    )
}
export default UseMemo