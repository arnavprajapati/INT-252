import React from 'react'
import { useLocation, Link } from 'react-router-dom'

const StudentDetail = () => {
    const { state } = useLocation()
    const student = state?.student

    return (
        <div>
            <h2>{student.name}'s Details</h2>
            <p>Email: {student.email}</p>
            <p>Course: {student.course}</p>
            <Link to="/">Back</Link>
        </div>
    )
}

export default StudentDetail