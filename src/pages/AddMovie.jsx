// AddMovie.jsx
import { useState } from "react"
import { useOutletContext, useNavigate } from "react-router-dom"

export default function AddMovie() {
  const { movies, setMovies } = useOutletContext()
  const navigate = useNavigate()

  const [title, setTitle] = useState("")
  const [genre, setGenre] = useState("Action")
  const [year, setYear] = useState("")
  const [image, setImage] = useState("")

  const handleSubmit = e => {
    e.preventDefault()
    const newMovie = {
      id: Date.now(),
      title,
      genre,
      year: parseInt(year),
      image,
    }
    setMovies([...movies, newMovie])
    navigate("/") // go back to list
  }

  return (
    <div className="flex justify-center items-center min-h-[70vh] bg-gray-50">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white p-8 rounded-2xl shadow-md border border-gray-100"
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          🎬 Add a New Movie
        </h2>

        {/* Title */}
        <label className="block mb-2 text-sm font-medium text-gray-700">
          Title
        </label>
        <input
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="w-full border border-gray-300 p-3 mb-4 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        {/* Genre */}
        <label className="block mb-2 text-sm font-medium text-gray-700">
          Genre
        </label>
        <select
          value={genre}
          onChange={e => setGenre(e.target.value)}
          className="w-full border border-gray-300 p-3 mb-4 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option>Action</option>
          <option>Sci-Fi</option>
          <option>Romance</option>
        </select>

        {/* Year */}
        <label className="block mb-2 text-sm font-medium text-gray-700">
          Year
        </label>
        <input
          type="number"
          value={year}
          onChange={e => setYear(e.target.value)}
          className="w-full border border-gray-300 p-3 mb-4 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        {/* Image URL */}
        <label className="block mb-2 text-sm font-medium text-gray-700">
          Image URL
        </label>
        <input
          type="url"
          value={image}
          onChange={e => setImage(e.target.value)}
          className="w-full border border-gray-300 p-3 mb-6 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-3 rounded-lg shadow-md transition"
        >
          ➕ Add Movie
        </button>
      </form>
    </div>
  )
}
