import React from 'react'
import { Link } from 'react-router-dom'

function Card({ movie }) {
  return (
    <div className="bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-xl">

      <img
        src={movie.image}
        alt={movie.title}
        className="w-full h-100 w-100"
        onError={(e) => {
          e.target.style.display = 'none'
        }}
      />

      <div className="p-5">
        <h2 className="text-xl font-bold mb-2">
          {movie.title}
        </h2>

        <p className="text-gray-600">{movie.genre}</p>
        <p className="text-gray-600">{movie.year}</p>

        <Link
          to={`/view/${movie.id}`}
          className="flex justify-center bg-red-700 text-white px-4 py-2 rounded mt-4"
        >
          View Details
        </Link>
      </div>

    </div>
  )
}

export default Card