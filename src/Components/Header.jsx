import React from 'react'
import { MdMovieCreation } from 'react-icons/md'
import { Link } from 'react-router-dom'


function Header() {
  return (
    <div className='bg-black  text-amber-800  bg-center text-white p-8'>
    <div className='flex  items-center justify-between'>

    <h1 className='flex items-center text-3xl font-bold gap-3 text-red-800'><MdMovieCreation className='text-3xl font-bold'/> Movie Explorer for you!</h1>
      
    <Link to="/addmovie" className="bg-red-800 text-white px-5 py-2 rounded">Add Movie</Link>
    </div>
        </div>
  )
}

export default Header
