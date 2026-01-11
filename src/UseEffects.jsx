import React, { useState } from 'react'
import { useEffect } from 'react';

const useEffects = () => {
    useEffect(() => {
        // Side-effect logic goes here
        return () => {
            // Cleanup logic goes here
            // This function runs when the component unmounts
        };
    },
        [
            // Dependency array
        ]);

    const [user, setUser] = useState([])

    const fetchUser = async () => {
        const response = await fetch("https://jsonplaceholder.typicode.com/users")
        const data = await response.json()
        setUser(data);
    }

    useEffect(() => {
        fetchUser();

        const timer = setTimeout(() => {
            setUser([]);    
        }, 6000);

        return () => {
            clearTimeout(timer)
        };
    }, []);

    const [seconds, setSeconds] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setSeconds((prevSecond) => prevSecond + 1)
        }, 500)
        // return () => clearInterval(interval)
    }, [])



    return (
        <>
            <h3>useEffect</h3>
            <h5>What is useEffect in React?</h5>
            <h5>All Users</h5>
            {
                user.length === 0 ? <p>User not Found</p> : user.map((item) => {
                    return (
                        <p key={item.id}>{item.name}</p>
                    )
                })
            }
            <h2>{seconds}</h2>
        </>
    )
}

export default useEffects