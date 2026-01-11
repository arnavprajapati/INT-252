import React, { useState } from 'react'

const FormValidation = () => {
    const [user, setUser] = useState({
        email: '',
        password: ''
    })

    const [errors, setErrors] = useState({
        email: '',
        password: ''
    })

    const validate = () => {
        let isValid = true
        const newErrors = { email: '', password: '' }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!user.email.trim()) {
            newErrors.email = 'Email is required'
            isValid = false
        } else if (!emailRegex.test(user.email)) {
            newErrors.email = 'Please enter a valid email'
            isValid = false
        }

        if (user.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters'
            isValid = false
        }

        setErrors(newErrors)
        return isValid
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        if (validate()) {
            console.log('Form submitted:', user)
            setUser({
                email: '',
                password: ''
            })
            setErrors({ email: '', password: '' })
        }
    }

    return (
        <div>
            <p>Form Validation</p>
            <form onSubmit={handleSubmit}>

                <input
                    type="email"
                    placeholder="Enter your email"
                    value={user.email}
                    onChange={(e) => setUser({ ...user, email: e.target.value })}
                />
                {errors.email && <span style={{ color: 'red' }}>{errors.email}</span>}
                <br />

                <input
                    type="password"
                    placeholder="Enter your password"
                    value={user.password}
                    onChange={(e) => setUser({ ...user, password: e.target.value })}
                />
                {errors.password && <span style={{ color: 'red' }}>{errors.password}</span>}
                <br />

                <button type="submit">Submit</button>
            </form>
        </div>
    )
}

export default FormValidation
