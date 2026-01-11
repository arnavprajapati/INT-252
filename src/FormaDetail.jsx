import React from 'react'
import { useName } from "./NameContext";

const FormaDetail = () => {
    const { names, setName } = useName(); 
    return (
        <div>
            FormaDetail Component
            <form onSubmit={(e) => e.preventDefault()}>
                <input
                    type="text"
                    placeholder="Enter something"
                    value={names}
                    onChange={(e) => setName(e.target.value)}
                />
                <button type="submit" className='cursor-pointer'>Submit</button>
            </form>
        </div>
    )
}

export default FormaDetail;
