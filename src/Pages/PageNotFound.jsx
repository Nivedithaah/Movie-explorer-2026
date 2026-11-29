
import React from 'react'
import { Link } from 'react-router-dom'
import { MdMovieCreation } from 'react-icons/md'

function PageNotFound() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-center items-center text-center p-6">

      <MdMovieCreation className="text-red-600 text-7xl mb-5" />

      <h1 className="text-8xl font-bold text-red-600">
        404
      </h1>

      <h2 className="text-3xl font-bold mt-4">
        Page Not Found!
      </h2>

      <p className="text-gray-400 mt-4 max-w-md">
      Oops! Sorry!
        The page you are looking for doesn't exist.
      </p>

      <Link
        to="/"
        className="mt-8 bg-red-600 hover:bg-red-700 px-8 py-3 rounded-full font-semibold transition"
      >
        Back to Home
      </Link>

      <p className="text-gray-600 mt-10 text-sm">
        Movie Explorer
      </p>

    </div>
  )
}

export default PageNotFound
