import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Moviedashboard = () => {
    const [data, setData] = useState([])

    const fetchData = async () => {
        try {
            const response = await axios.get(
                'https://jsonfakery.com/movies/infinite-scroll'
            )
            setData(response.data.data)
        } catch (error) {
            console.error(error)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    const toggleFavourite = (movie) => {
        let updated
        if (favourites.some((m) => m.id === movie.id)) {
            updated = favourites
        } else {
            updated = [...favourites, movie]
            localStorage.setItem('favourites', JSON.stringify(updated))
            setFavourites(updated)
        }

        navigate('/favourites')
    }


    return (
        <div className="p-6">
            <div>
                <h2 className="text-3xl font-bold mb-6 text-center">
                    Movie Dashboard
                </h2>

            </div>

            <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {data.map((movie) => (
                    <Link
                        key={movie.id}
                        to={`/movies/${movie.id}`}
                        className="bg-white rounded-xl shadow"
                    >
                        <img
                            src={movie.poster_path}
                            alt={movie.original_title}
                            className="w-full h-64 object-cover rounded-t-xl"
                        />

                        <div className="p-4">
                            <h4 className="font-semibold text-lg truncate">
                                {movie.original_title}
                            </h4>
                            <p className="text-yellow-500 font-medium mt-1">
                                ⭐ {movie.vote_average}
                            </p>
                            <button
                                onClick={() => toggleFavourite(movie)}
                                className="mt-3 w-full py-2 bg-gray-200 rounded"
                            >
                                Favourite
                            </button>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default Moviedashboard