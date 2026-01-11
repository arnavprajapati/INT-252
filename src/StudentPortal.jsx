import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const StudentPortal = () => {
    const [students, setStudents] = useState(() => {
        const storedStudents = localStorage.getItem('students')
        return storedStudents ? JSON.parse(storedStudents) : []
    })

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        course: ''
    })

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        if (!formData.name || !formData.email || !formData.course) return

        const newStudent = {
            id: Date.now(),
            ...formData
        }

        const updatedStudents = [...students, newStudent]
        setStudents(updatedStudents)

        localStorage.setItem('students', JSON.stringify(updatedStudents))

        setFormData({ name: '', email: '', course: '' })
    }

    return (
        <>
            <h2 className='text-center'>Student Portal</h2>

            <div className='w-full flex justify-center'>
                <form onSubmit={handleSubmit} className='w-[30%] flex flex-col gap-2 justify-center my-4'>
                    <input
                        name="name"
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleChange}
                        className='border border-black'
                    />
                    <input
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        className='border border-black'
                    />
                    <input
                        name="course"
                        placeholder="Course"
                        value={formData.course}
                        onChange={handleChange}
                        className='border border-black'
                    />
                    <button type="submit" className='border border-black w-[120px] cursor-pointer'>Add</button>
                </form>
            </div>

            <div className="w-full flex justify-center mt-6">
                <div className="overflow-x-auto w-[70%]">
                    <table className="w-full border border-gray-300 rounded-lg overflow-hidden shadow-md">
                        <thead className="bg-gray-800 text-white text-center">
                            <tr>
                                <th className="px-4 py-3 text-center">Name</th>
                                <th className="px-4 py-3 text-center">Email</th>
                                <th className="px-4 py-3 text-center">Course</th>
                            </tr>
                        </thead>

                        <tbody className="bg-white divide-y divide-gray-200 text-center">
                            {students.length === 0 ? (
                                <tr>
                                    <td colSpan="3" className="text-center py-6 text-gray-500">
                                        No students added yet
                                    </td>
                                </tr>
                            ) : (
                                students.map((student) => (
                                    <tr
                                        key={student.id}
                                        className="hover:bg-gray-100 transition-colors"
                                    >
                                        <td className="px-4 py-3 font-medium text-blue-600 hover:underline">
                                            <Link to={`/student/${student.id}`} state={{ student }}>
                                                {student.name}
                                            </Link>
                                        </td>
                                        <td className="px-4 py-3">{student.email}</td>
                                        <td className="px-4 py-3">{student.course}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

        </>
    )
}

export default StudentPortal