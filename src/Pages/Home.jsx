import React, { useEffect, useState } from 'react'
import ServerApi from '../Services/apiService'
import Card from '../Components/Card'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { FaSearch } from 'react-icons/fa'

function Home() {
  const [movies, setMovies] = useState([])
  const [search, setSearch] = useState('')

  const getMovies = async () => {
    try {
      const response = await ServerApi.get('/movies')
      setMovies(response.data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getMovies()
  }, [])

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  )

  return (

   <>
      <Header/>
      <div className='bg-gray-950/30'>
        <div className="container mx-auto px-6 py-10 ">
    
          <h1 className="text-3xl font-bold text-center mb-8">
            Explore Movies
          </h1>
    
          {/* Search Bar */}
          <div className="flex justify-center  items-center mb-10">
            <input
              type="text"
              placeholder="Search for a movie..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border border-gray-600 rounded-lg p-3 w-full max-w-md"
            /><FaSearch className='text-red-700 ms-5'/>
          </div>
    
          {/* Movie Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
    
            {filteredMovies.length > 0 ? (
              filteredMovies.map((movie) => (
                <Card key={movie.id} movie={movie} />
              ))
            ) : (
              <p className="text-center text-gray-500 col-span-3">
                No movies found.
              </p>
            )}
    
          </div>
    
        </div>
      </div>
      <Footer/>
   </>
  )
}

export default Home