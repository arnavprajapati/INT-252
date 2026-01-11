import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Favourite = () => {
    const [favourites, setFavourites] = useState([])

    useEffect(() => {
        const favs = JSON.parse(localStorage.getItem('favourites')) || []
        setFavourites(favs)
    }, [])

    if (favourites.length === 0) {
        return <div className="p-6 text-center">No favourites yet</div>
    }

    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-4">Favourite Movies</h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {favourites.map((movie) => (
                    <Link
                        key={movie.id}
                        to={`/movies/${movie.id}`}
                        className="bg-white rounded shadow"
                    >
                        <img
                            src={movie.poster_path}
                            className="h-56 w-full object-cover rounded-t"
                        />
                        <div className="p-2">
                            <p className="font-semibold truncate">
                                {movie.original_title}
                            </p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default Favourite
