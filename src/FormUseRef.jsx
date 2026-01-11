import React, { useRef } from 'react'

const FormUseRef = () => {

    const nameRef = useRef(null)
    const emailRef = useRef(null)

    const handleSubmit = (e) => {
        e.preventDefault()

        const user = {
            name: nameRef.current.value,
            email: emailRef.current.value
        }

        console.log('Form submitted using UseRef:', user)

        nameRef.current.value = ''
        emailRef.current.value = ''
    }

    return (
        <div>
            <p>Form using useRef</p>
            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Enter your name"
                    ref={nameRef}
                />
                <br />

                <input
                    type="email"
                    placeholder="Enter your email"
                    ref={emailRef}
                />
                <br />

                <button type="submit">Submit</button>
            </form>
        </div>
    )
}

export default FormUseRef