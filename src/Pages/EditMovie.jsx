
import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import ServerApi from '../Services/apiService'

function EditMovie() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [title, setTitle] = useState('')
  const [genre, setGenre] = useState('')
  const [year, setYear] = useState('')
  const [description, setDescription] = useState('')
  const [image, setImage] = useState('')

  const getMovie = async () => {
    try {
      const response = await ServerApi.get(`/movies/${id}`)

      setTitle(response.data.title)
      setGenre(response.data.genre)
      setYear(response.data.year)
      setDescription(response.data.description)
      setImage(response.data.image)

    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getMovie()
  }, [id])

  const handleUpdate = async (e) => {
    e.preventDefault()

    try {
      await ServerApi.put(`/movies/${id}`, {
        title,
        genre,
        year: Number(year),
        description,
        image
      })

      alert('Movie updated successfully!')
      navigate(`/view/${id}`)

    } catch (error) {
      console.log(error)
      alert('Unable to update movie!')
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10 bg-[url('https://images4.alphacoders.com/133/1338725.jpeg')] bg-cover ">

      <h1 className="text-3xl text-red-700 font-bold text-center mb-8">
        Edit Movie
      </h1>

      <form onSubmit={handleUpdate} className="max-w-xl mx-auto bg-gray-200/40 shadow-lg rounded-lg p-8">

        <input type="text" placeholder="Movie Title" value={title} onChange={(e) => setTitle(e.target.value)} className="border p-3 rounded w-full mb-4" required/>

        <input placeholder="Genre" value={genre}  onChange={(e) => setGenre(e.target.value)} className="border p-3 rounded w-full mb-4" required/>

        <input type="number" placeholder="Release Year" value={year} onChange={(e) => setYear(e.target.value)} className="border p-3 rounded w-full mb-4" required/>

        <textarea placeholder="Movie Description" value={description}  onChange={(e) => setDescription(e.target.value)} className="border p-3 rounded w-full mb-4" required/>

        <input type="text"  placeholder="Movie Image URL" value={image} onChange={(e) => setImage(e.target.value)} className="border p-3 rounded w-full mb-4" required/>

        <button type="submit"className="bg-red-600 text-white px-6 py-3 rounded-lg w-full hover:bg-red-700">
          Update Movie
        </button>

      </form>
    </div>
  )
}

export default EditMovie
