import React from 'react'
import { MdMovieCreation } from 'react-icons/md'

function Footer() {
  return (
    <footer className="bg-black text-white text-center p-8 ">
      <h2 className="text-2xl font-bold flex justify-center items-center gap-2">
        <MdMovieCreation className="text-red-500" />
        Movie Explorer
      </h2>

      <p className="text-gray-400 mt-3">
        Explore movies and discover your next favourite.
      </p>

      <p className="text-gray-500 mt-5 text-sm">
        © 2026 Movie Explorer. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer