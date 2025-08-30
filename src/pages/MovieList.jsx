// MovieList.jsx
import { useOutletContext } from "react-router-dom"
import { useState } from "react"

export default function MovieList() {
  const { movies } = useOutletContext()
  const [search, setSearch] = useState("")
  const [sort, setSort] = useState("title")
  const [filter, setFilter] = useState("All")

  const filteredMovies = movies
    .filter(m => filter === "All" || m.genre === filter)
    .filter(m => m.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) =>
      sort === "title" ? a.title.localeCompare(b.title) : a.year - b.year
    )

  return (
    <div className="max-w-6xl mx-auto">
      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search movies..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="flex-1 border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <select
          value={sort}
          onChange={e => setSort(e.target.value)}
          className="border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="title">Sort by Title</option>
          <option value="year">Sort by Year</option>
        </select>
        <select
          value={filter}
          onChange={e => setFilter(e.target.value)}
          className="border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option>All</option>
          <option>Action</option>
          <option>Sci-Fi</option>
          <option>Romance</option>
        </select>
      </div>

      {/* Movies Grid */}
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMovies.map(m => (
          <li
            key={m.id}
            className="p-5 bg-white rounded-2xl shadow hover:shadow-lg transition flex flex-col items-center"
          >
            {m.image && (
              <img
                src={m.image}
                alt={m.title}
                className="w-full h-60 object-cover rounded-lg mb-4"
              />
            )}
            <h2 className="text-lg font-bold text-gray-800 mb-2">{m.title}</h2>
            <p className="text-gray-600">{m.genre} • {m.year}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
