import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

const MovieDetail = () => {
    const { id } = useParams()
    const [movie, setMovie] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        setLoading(true)
        axios
            .get('https://jsonfakery.com/movies/infinite-scroll')
            .then((res) => {
                const found = res.data.data.find(
                    (m) => String(m.id) === String(id)
                )
                setMovie(found)
                setLoading(false)
            })
            .catch(() => setLoading(false))
    }, [id])

    if (loading) return <div className="p-6">Loading...</div>
    if (!movie) return <div className="p-6 text-red-500">Movie not found</div>

    return (
        <div className="p-6 max-w-4xl mx-auto">
            <Link to="/" className="text-blue-500 underline">
                ← Back
            </Link>

            <div className="mt-6 flex flex-col md:flex-row gap-6">
                <img
                    src={movie.poster_path}
                    alt={movie.original_title}
                    className="w-full md:w-1/3 rounded-xl"
                />

                <div>
                    <h1 className="text-3xl font-bold">
                        {movie.original_title}
                    </h1>
                    <p className="mt-2 text-yellow-500 font-semibold">
                        ⭐ {movie.vote_average}
                    </p>
                    <p className="mt-4 text-gray-600">
                        {movie.overview || 'No description available.'}
                    </p>
                </div>
            </div>
        </div>
    )
}

export default MovieDetail
