// App.jsx
import { useState, useEffect } from "react"
import { Link, Outlet } from "react-router-dom"

export default function App() {
  const [movies, setMovies] = useState(() => {
    const saved = localStorage.getItem("movies")
    return saved ? JSON.parse(saved) : [
      { id: 1, title: "Inception", genre: "Sci-Fi", year: 2010, image: "https://m.media-amazon.com/images/I/51zUbui+gbL._AC_.jpg" },
      { id: 2, title: "Titanic", genre: "Romance", year: 1997, image: "https://m.media-amazon.com/images/I/71yAzxN1qIL._AC_SL1024_.jpg" },
      { id: 3, title: "The Dark Knight", genre: "Action", year: 2008, image: "https://m.media-amazon.com/images/I/51k0qa6q8XL._AC_.jpg" },
    ]
  })

  useEffect(() => {
    localStorage.setItem("movies", JSON.stringify(movies))
  }, [movies])

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <nav className="flex gap-6 mb-6 text-lg font-medium">
        <Link to="/" className="text-blue-600 hover:underline">🎥 Movie List</Link>
        <Link to="/add" className="text-blue-600 hover:underline">➕ Add Movie</Link>
      </nav>
      <Outlet context={{ movies, setMovies }} />
    </div>
  )
}
