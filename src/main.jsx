import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import MovieList from './pages/MovieList'
import AddMovie from './pages/AddMovie'
import './index.css'


ReactDOM.createRoot(document.getElementById('root')).render(
<React.StrictMode>
<BrowserRouter>
<Routes>
<Route path="/" element={<App />}>
<Route index element={<MovieList />} />
<Route path="add" element={<AddMovie />} />
</Route>
</Routes>
</BrowserRouter>
</React.StrictMode>,
)