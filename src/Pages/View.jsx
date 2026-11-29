
import React, { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import ServerApi from '../Services/apiService'
import Footer from '../Components/Footer'
import Header from '../Components/Header'

function View() {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)
  const navigate = useNavigate()

  const getMovie = async () => {
    try {
      const response = await ServerApi.get(`/movies/${id}`)
      setMovie(response.data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getMovie()
  }, [id])

  if (!movie) {
    return <p className="text-center p-10">Loading movie details...</p>
  }

  const handleDelete = async () => {
    const confirmDelete = window.confirm('Are you sure you want to delete this movie?')

    if (confirmDelete) {
      try {
        await ServerApi.delete(`/movies/${id}`)
        alert('Movie deleted successfully!')
        navigate('/')
      } catch (error) {
        console.log(error)
        alert('Unable to delete movie!')
      }
    }
  }

  return (
    <>
      <div className="bg-[url('https://live.staticflickr.com/8735/16345335383_ea4a14e802_h.jpg')] bg-cover  w-full">
        <div className="container mx-auto px-6 py-20">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-gray-200/40 shadow-lg rounded-lg p-6 ">

            {/* Movie Image */}
            <div className="flex justify-center ">
              <img src={movie.image} alt={movie.title} className="w-64 h-90 object-cover rounded-lg shadow-md" />
            </div>

            {/* Movie Details */}
            <div className="flex flex-col justify-center">
              <h1 className="text-3xl font-bold mb-4 text-black">
                {movie.title}
              </h1>

              <p className="font-semibold mb-2">
                Genre: {movie.genre}
              </p>

              <p className="font-semibold mb-4">
                Year: {movie.year}
              </p>

              <h3 className="text-xl font-semibold mb-2">
                Description :
              </h3>

              <p className="font-semibold">
                {movie.description}
              </p>
              <div className="flex justify-center items-center gap-6  ">
                <Link to={`/edit/${movie.id}`} className="bg-blue-600 text-white px-5 py-2 rounded mt-4 w-fit">
                  Edit Movie
                </Link>
                <button onClick={handleDelete} className="bg-red-600 text-white px-5 py-2 rounded mt-4 ml-3">Delete Movie
                </button>
              </div>
              <div className='flex justify-center '>
                <Link to="/" className="bg-amber-700/50 text-black px-5 py-2 rounded mt-4 w-fit">
                  Back to Home
                </Link>
              </div>

            </div>

          </div>
        </div>

      </div>
      <Footer />
    </>
  )
}

export default View
