import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Search = ({ nav }) => {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    const q = query.trim()
    if (q) navigate(`/courses?q=${encodeURIComponent(q)}`)
    else navigate('/courses')
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center overflow-hidden rounded-lg bg-white" role="search">
      <label htmlFor="course-search" className="sr-only">
        Search courses
      </label>
      <input
        id="course-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search courses..."
        className="w-full px-4 py-2 text-sm text-[#136e61] placeholder:text-[#136e61]/70 focus:outline-none"
      />
      {!nav && (
        <button
          type="submit"
          className="bg-[#136e61] px-5 py-2 text-sm text-white transition hover:bg-[#0f5a50]"
        >
          Search
        </button>
      )}
    </form>
  )
}

export default Search
