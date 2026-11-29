
import React, { useState } from 'react'
import ServerApi from '../Services/apiService'
import { useNavigate } from 'react-router-dom'
import Footer from '../Components/Footer'

function AddMovie() {
    const [title, setTitle] = useState('')
    const [genre, setGenre] = useState('')
    const [year, setYear] = useState('')
    const [description, setDescription] = useState('')
    const [image, setImage] = useState('')

    const navigate = useNavigate()

    const handleAddMovie = async (e) => {
        e.preventDefault()

        try {
            const response = await ServerApi.post('/movies', {
                title,
                genre,
                year: Number(year),
                description,
                image
            })

            alert('Movie added successfully!')
            navigate('/')
        } catch (error) {
            console.log(error)
            alert('Something went wrong!')
        }
    }

    return (
        <>
            <div className="bg-[url('https://4kwallpapers.com/images/wallpapers/tom-cruise-mission-2880x1800-22283.jpg')] bg-cover bg-center w-full">
                
                <div className="container mx-auto px-6 py-10 ">
        
                    <h1 className="text-3xl font-bold text-white text-center mb-8">
                        Add New Movie
                    </h1>
        
                    <form onSubmit={handleAddMovie}className="max-w-xl mx-auto bg-gray-200/80 shadow-lg rounded-lg p-8">
        
                        <input type="text" placeholder="Movie Title" value={title} onChange={(e) => setTitle(e.target.value)} className="border p-3 text-bold rounded w-full mb-4" required />
        
                        <input  type="text" placeholder="Genre" value={genre} onChange={(e) => setGenre(e.target.value)} className="border p-3 rounded w-full mb-4" required   />
        
                        <input type="number" placeholder="Release Year"  value={year} onChange={(e) => setYear(e.target.value)}  className="border p-3 rounded w-full mb-4" required />
        
                        <textarea  placeholder="Movie Description"  value={description}   onChange={(e) => setDescription(e.target.value)}  className="border p-3 rounded w-full mb-4"  required/>
        
                        <input type="text"  placeholder="Movie Image URL" value={image} onChange={(e) => setImage(e.target.value)} className="border p-3 rounded w-full mb-4" required />
        
                        <button type="submit" className="bg-red-600 text-white px-6 py-3 rounded-lg w-full hover:bg-red-700" >Add Movie
                        </button>
        
                    </form>
                </div>
        
            </div>   
       <Footer/>
        </>
         )
}

export default AddMovie
