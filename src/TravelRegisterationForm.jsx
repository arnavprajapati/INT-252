import React, { useEffect, useState } from 'react'
import axios from 'axios'

const TravelRegisterationForm = () => {
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        fromDate: '',
        toDate: '',
        participants: 1
    })

    const [errors, setErrors] = useState({})

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get('https://mocki.io/v1/921a0c68-b166-4032-a2d4-38439f38ba5c');
                setData(response.data);
            } catch (error) {
                console.error('Error fetching data:', error);
                setError('Failed to fetch data');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [])

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }))
        }
    }

    const validate = () => {
        const newErrors = {}

        if (!formData.fullName.trim()) {
            newErrors.fullName = 'Full name is required'
        } else if (formData.fullName.trim().length < 3) {
            newErrors.fullName = 'Name must be at least 3 characters'
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required'
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = 'Please enter a valid email'
        }

        if (!formData.fromDate) {
            newErrors.fromDate = 'Start date is required'
        }
        if (!formData.toDate) {
            newErrors.toDate = 'End date is required'
        }
        if (formData.fromDate && formData.toDate && formData.fromDate > formData.toDate) {
            newErrors.toDate = 'End date must be after start date'
        }

        if (!formData.participants || formData.participants < 1) {
            newErrors.participants = 'At least 1 participant required'
        } else if (formData.participants < 4) {
            newErrors.participants = 'Minimum 4 participants allowed'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (validate()) {
            console.log('Form submitted:', formData)
            alert('Registration successful!')
            setFormData({
                fullName: '',
                email: '',
                fromDate: '',
                toDate: '',
                participants: 1
            })
        }
    }

    if (loading) return <div>Loading...</div>
    if (error) return <div>{error}</div>

    return (
        <div className=" bg-gray-100 flex items-center justify-center p-6">
            <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg gap-6">
                <div className="p-6 flex flex-col">
                    <div className="flex items-start gap-4">
                        <img
                            src={'https://images.pexels.com/photos/88212/pexels-photo-88212.jpeg?cs=srgb&dl=pexels-umaraffan499-88212.jpg&fm=jpg'}
                            alt={data?.name}
                            className="w-28 h-28 rounded-lg object-cover shadow-sm"
                        />
                        <div>
                            <h1 className="text-2xl font-semibold text-gray-800">
                                Travel Registration
                            </h1>
                            <h2 className="text-lg text-gray-600 mt-1">
                                {data?.name}, <span className="font-medium">{data?.country}</span>
                            </h2>
                            <p className="text-sm text-gray-500 mt-2">{data?.region}</p>
                        </div>
                    </div>

                    <p className="mt-4 text-gray-700 text-sm leading-relaxed">
                        {data?.description}
                    </p>

                    <div className="mt-4 text-sm text-gray-600 space-y-1">
                        <p>
                            <span className="font-semibold text-gray-800">Best Time:</span>{' '}
                            {data?.bestTimeToVisit?.from ?? 'N/A'} - {data?.bestTimeToVisit?.to ?? 'N/A'}
                        </p>
                        <p>
                            <span className="font-semibold text-gray-800">Coordinates:</span>{' '}
                            Lat: {data?.coordinates?.lat ?? 'N/A'}, Lng: {data?.coordinates?.lng ?? 'N/A'}
                        </p>
                    </div>

                    <div className="mt-auto pt-4">
                        <span className="inline-block bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-medium">
                            {data?.region}
                        </span>
                    </div>
                </div>

                <div className="p-6 bg-gray-50">
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        <h3 className="text-lg font-semibold text-gray-800">Register to Visit</h3>

                        <div>
                            <label className="block text-sm text-gray-600 mb-1">Full name</label>
                            <input
                                type="text"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                placeholder="John Doe"
                                className={`w-full px-3 py-2 border rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-200 ${errors.fullName ? 'border-red-500' : 'border-gray-200'}`}
                            />
                            {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
                        </div>

                        <div>
                            <label className="block text-sm text-gray-600 mb-1">Email</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="you@example.com"
                                className={`w-full px-3 py-2 border rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-200 ${errors.email ? 'border-red-500' : 'border-gray-200'}`}
                            />
                            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="block text-sm text-gray-600 mb-1">From</label>
                                <input
                                    type="date"
                                    name="fromDate"
                                    value={formData.fromDate}
                                    onChange={handleChange}
                                    className={`w-full px-3 py-2 border rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-200 ${errors.fromDate ? 'border-red-500' : 'border-gray-200'}`}
                                />
                                {errors.fromDate && <p className="text-red-500 text-xs mt-1">{errors.fromDate}</p>}
                            </div>
                            <div>
                                <label className="block text-sm text-gray-600 mb-1">To</label>
                                <input
                                    type="date"
                                    name="toDate"
                                    value={formData.toDate}
                                    onChange={handleChange}
                                    className={`w-full px-3 py-2 border rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-200 ${errors.toDate ? 'border-red-500' : 'border-gray-200'}`}
                                />
                                {errors.toDate && <p className="text-red-500 text-xs mt-1">{errors.toDate}</p>}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm text-gray-600 mb-1">Participants</label>
                            <input
                                type="number"
                                name="participants"
                                value={formData.participants}
                                onChange={handleChange}
                                min="1"
                                max="20"
                                className={`w-full px-3 py-2 border rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-200 ${errors.participants ? 'border-red-500' : 'border-gray-200'}`}
                            />
                            {errors.participants && <p className="text-red-500 text-xs mt-1">{errors.participants}</p>}
                        </div>

                        <div className="pt-2">
                            <button
                                type="submit"
                                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-md font-medium transition"
                            >
                                Submit Registration
                            </button>
                        </div>

                        <p className="text-xs text-gray-500 mt-2">
                            Destination: <span className="font-medium text-gray-700">{data?.name}</span>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default TravelRegisterationForm