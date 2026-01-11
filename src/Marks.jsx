import React from 'react'
import { useName } from "./NameContext";


export const Marks = ({ marks }) => {
    return (
        <div>
            {
                marks >= 40 ? "Pass" : "Fail"
            }
        </div>
    )
}

export const Name = () => {
    const { names } = useName();
    return (
        <div>
            <p>{names}</p>
        </div>
    )
}