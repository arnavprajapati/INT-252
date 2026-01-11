import React, { useEffect, useState } from 'react'
const WelcomeMessage = () => {
    const [name, setName] = useState('')

    useEffect(() => {
        if (name) {
            alert(`Welcome ${name} to the React World`)
        }
    }, [name])

    return (
        <div className="flex gap-8 w-full justify-center mt-11">
            <button
                className="border border-black px-4 py-2 cursor-pointer shadow-2xl bg-amber-400 rounded"
                onClick={() => setName('Arnav')}
            >
                Button 1
            </button>

            <button
                className="border border-black px-4 py-2 cursor-pointer shadow-2xl bg-amber-600 rounded"
                onClick={() => setName('Rahul')}
            >
                Button 2
            </button>
        </div>
    )
}
export default WelcomeMessage