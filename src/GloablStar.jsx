import React from 'react'
import { useName } from "./NameContext";


const GloablStar = () => {
    const { names } = useName();
    return (
        <div>
            <h2>Global Star Name</h2>
            <p>{names}</p>
        </div>
    )
}

export default GloablStar