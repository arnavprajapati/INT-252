import React, { useState } from 'react'

const Form = () => {
    const [user, setUser] = useState({
        name: '',
        email: ''
    })

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log('Form submitted using useState:', user)

        setUser({
            name: '',
            email: ''
        })
    }

    return (
        <div>
            <p>Form using useState</p>
            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Enter your name"
                    value={user.name}
                    onChange={(e) => setUser({ ...user, name: e.target.value })}
                />
                <br />

                <input
                    type="email"
                    placeholder="Enter your email"
                    value={user.email}
                    onChange={(e) => setUser({ ...user, email: e.target.value })}
                />
                <br />

                <button type="submit">Submit</button>
            </form>
        </div>
    )
}

export default Form
