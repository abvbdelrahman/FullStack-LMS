import { FaStar } from 'react-icons/fa'
import { FiHeart } from 'react-icons/fi'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useCart } from '../hooks/useCart'
import { enrollInCourse } from '../api/enrollments'
import { ApiError } from '../api/client'

const Course = ({ course }) => {
  const { isAuthenticated } = useAuth()
  const { addToCart } = useCart()
  const navigate = useNavigate()

  const handleEnroll = async (e) => {
    e.preventDefault()
    e.stopPropagation()

    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: `/courses/${course.id}` } } })
      return
    }

    if (course.price > 0) {
      addToCart(course)
      navigate('/cart')
      return
    }

    try {
      await enrollInCourse(course.id)
      navigate('/my-learnings')
    } catch (err) {
      alert(err instanceof ApiError ? err.message : 'Enrollment failed')
    }
  }

  return (
    <article className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      <Link to={`/courses/${course.id}`} className="block">
        <div className="relative">
          <img src={course.image} alt={course.title} className="h-56 w-full object-cover" />
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              addToCart(course)
            }}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm transition hover:scale-110"
            aria-label="Add to cart"
          >
            <FiHeart className="text-[#063B3B]" />
          </button>
        </div>

        <div className="p-5">
          <div className="mb-4 flex items-center gap-3">
            <img
              src={course.instructor?.avatar}
              alt={course.instructor?.name}
              className="h-11 w-11 rounded-full object-cover"
            />
            <div>
              <h3 className="text-sm font-semibold text-[#063B3B]">{course.instructor?.name}</h3>
              <p className="text-xs text-gray-500">{course.instructor?.role}</p>
            </div>
          </div>

          <h2 className="text-xl font-bold leading-snug text-[#063B3B] line-clamp-2">{course.title}</h2>
          <p className="mt-3 text-sm leading-6 text-gray-500 line-clamp-3">{course.description}</p>
        </div>
      </Link>

      <div className="flex items-center justify-between border-t border-gray-100 px-5 pb-5 pt-4">
        <div className="flex items-center gap-1 text-sm text-[#063B3B]">
          <FaStar className="text-yellow-400" />
          <span className="font-medium">{course.rating}</span>
          <span className="text-gray-400">({Math.round((course.reviews || 0) / 1000)}k reviews)</span>
        </div>
        <button
          type="button"
          onClick={handleEnroll}
          className="rounded-lg bg-[#063B3B] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#0A5C52]"
        >
          {course.price > 0 ? 'Add to Cart' : 'Enroll'}
        </button>
      </div>
    </article>
  )
}

export default Course
