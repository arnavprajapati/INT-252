import React from 'react'

const TwoAlertButtons = () => {
    return (
        <div className="flex gap-8 w-full justify-center mt-11">
            <button
                onClick={() => alert('Hello World!')}
                className="border border-black px-4 py-2 cursor-pointer shadow-2xl bg-amber-400 rounded"
            >
                Button 1
            </button>

            <button
                onClick={() => alert('Say Good Bye!')}
                className="border border-black px-4 py-2 cursor-pointer shadow-2xl bg-amber-600 rounded"
            >
                Button 2
            </button>
        </div>
    )
}

export default TwoAlertButtons
