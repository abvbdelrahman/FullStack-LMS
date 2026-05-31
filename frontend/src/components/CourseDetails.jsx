import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { fetchCourseById } from '../api/courses'
import { enrollInCourse, fetchMyEnrollments } from '../api/enrollments'
import { fetchCourseReviews, createReview } from '../api/reviews'
import { useAuth } from '../hooks/useAuth'
import { useCart } from '../hooks/useCart'
import { ApiError } from '../api/client'
import coursesMock from '../data/courses'
import PageMeta from './PageMeta'

const CourseDetails = () => {
  const [activeTab, setActiveTab] = useState('info')
  const [course, setCourse] = useState(null)
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [enrolling, setEnrolling] = useState(false)
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' })
  const [enrolledCourseId, setEnrolledCourseId] = useState('')
  const { id } = useParams()
  const { isAuthenticated } = useAuth()
  const { addToCart } = useCart()
  const navigate = useNavigate()

  useEffect(() => {
    let cancelled = false

    const load = async () => {
      setLoading(true)
      try {
        const data = await fetchCourseById(id)
        if (!cancelled) setCourse(data)
      } catch {
        const mock = coursesMock.find((c) => String(c.id) === String(id))
        if (!cancelled) setCourse(mock ? { ...mock, id: mock.id } : null)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [id])

  useEffect(() => {
    if (!course?.id) return
    fetchCourseReviews(course.id)
      .then(setReviews)
      .catch(() => setReviews([]))
  }, [course?.id])

  useEffect(() => {
    if (!isAuthenticated || !course?.id) {
      return
    }

    fetchMyEnrollments()
      .then((enrollments) => {
        const enrolled = enrollments.some((e) => {
          const courseId = e.course?.id || e.course?._id || e.course
          return String(courseId) === String(course.id)
        })
        setEnrolledCourseId(enrolled ? String(course.id) : '')
      })
      .catch(() => setEnrolledCourseId(''))
  }, [isAuthenticated, course?.id])

  const isEnrolled = isAuthenticated && enrolledCourseId === String(course?.id)

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: `/courses/${id}` } } })
      return
    }

    if (course.price > 0) {
      addToCart(course)
      navigate('/cart')
      return
    }

    setEnrolling(true)
    try {
      await enrollInCourse(course.id)
      navigate('/my-learnings')
    } catch (err) {
      alert(err instanceof ApiError ? err.message : 'Enrollment failed')
    } finally {
      setEnrolling(false)
    }
  }

  const handleReviewSubmit = async (e) => {
    e.preventDefault()
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
    try {
      await createReview(course.id, reviewForm)
      const updated = await fetchCourseReviews(course.id)
      setReviews(updated)
      setReviewForm({ rating: 5, comment: '' })
    } catch (err) {
      alert(err instanceof ApiError ? err.message : 'Could not submit review')
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto py-20 text-center text-gray-500">Loading course...</div>
    )
  }

  if (!course) {
    return (
      <div className="container mx-auto py-20">
        <h1 className="text-3xl font-bold text-[#063B3B]">Course not found</h1>
        <Link to="/courses" className="mt-4 inline-block text-[#136e61] hover:underline">
          Back to courses
        </Link>
      </div>
    )
  }

  return (
    <div className="container mx-auto py-20">
      <PageMeta title={course.title} description={course.description} />

      <div className="rounded-4xl bg-[#0F3E3A] p-10 text-white shadow-xl">
        <div className="grid gap-10 lg:grid-cols-[1.5fr,1fr] lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-3 rounded-full bg-[#154D4B] px-4 py-2 text-sm text-[#B8F3E5]">
              <span>{course.duration}</span>
              <span className="h-1 w-1 rounded-full bg-[#B8F3E5] block" />
              <span>{course.modules}</span>
            </div>
            <h1 className="text-4xl font-semibold leading-tight md:text-5xl">{course.title}</h1>
            <p className="max-w-2xl text-base leading-8 text-[#D4EAE6]">{course.description}</p>
            <div className="flex flex-wrap items-center gap-6 text-sm text-[#D4EAE6]">
              <span>{course.rating} ⭐</span>
              <span>({(course.reviews || 0).toLocaleString()} reviews)</span>
            </div>
            <div className="flex flex-wrap items-center gap-4 rounded-3xl border border-white/20 bg-white/10 p-4">
              <img
                src={course.instructor?.avatar}
                alt={course.instructor?.name}
                className="h-14 w-14 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold">Instructor: {course.instructor?.name}</p>
                <p className="text-sm text-[#C4E7DD]">{course.instructor?.role}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-10 xl:grid-cols-[1.5fr,0.9fr]">
        <div className="space-y-8">
          <div className="rounded-4xl bg-white p-8 shadow-sm">
            <div className="mb-6 overflow-hidden rounded-2xl border border-slate-200">
              <img src={course.image} alt={course.title} className="h-56 w-full object-cover" />
            </div>
            <div className="mb-8 flex flex-wrap gap-4">
              {['info', 'reviews'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-full px-6 py-3 text-sm font-semibold transition ${
                    activeTab === tab
                      ? 'bg-[#0F3E3A] text-white shadow-lg'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {tab === 'info' ? 'Course Info' : 'Reviews'}
                </button>
              ))}
            </div>

            {activeTab === 'info' ? (
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-semibold text-[#063B3B]">Course Description</h2>
                  <p className="mt-4 text-gray-600 leading-7">{course.description}</p>
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-[#063B3B]">Course Content</h3>
                  <div className="space-y-3">
                    {(course.sections || []).map((section, index) => (
                      <details
                        key={index}
                        className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50"
                      >
                        <summary className="cursor-pointer px-6 py-5 text-lg font-semibold text-[#063B3B]">
                          {section.title}
                        </summary>
                        {section.items?.length > 0 ? (
                          <div className="space-y-3 border-t border-slate-200 px-6 py-4">
                            {section.items.map((item, itemIndex) => (
                              <div
                                key={itemIndex}
                                className="rounded-3xl bg-white px-4 py-3 shadow-sm"
                              >
                                <div className="flex items-start justify-between gap-4">
                                  <div>
                                    <div className="flex flex-wrap items-center gap-2">
                                      <span className="font-medium text-[#063B3B]">
                                        {item.title || item.label}
                                      </span>
                                      {item.isPreview && (
                                        <span className="rounded-full bg-[#D6FF3E] px-2 py-0.5 text-xs font-semibold text-[#063B3B]">
                                          Preview
                                        </span>
                                      )}
                                    </div>
                                    {item.description && (
                                      <p className="mt-1 text-sm leading-6 text-slate-500">
                                        {item.description}
                                      </p>
                                    )}
                                  </div>
                                  <div className="text-right text-sm text-slate-500">
                                    <p>{item.duration}</p>
                                    {item.type && <p className="capitalize">{item.type}</p>}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="border-t border-slate-200 px-6 py-4 text-sm text-slate-500">
                            No preview content available.
                          </div>
                        )}
                      </details>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {reviews.length === 0 ? (
                  <p className="text-gray-600">No reviews yet. Be the first to review!</p>
                ) : (
                  reviews.map((r) => (
                    <div key={r.id} className="rounded-2xl border border-slate-200 p-4">
                      <p className="font-semibold text-[#063B3B]">{r.user?.name}</p>
                      <p className="text-yellow-500 text-sm">{r.rating} ⭐</p>
                      <p className="mt-2 text-gray-600">{r.comment}</p>
                    </div>
                  ))
                )}
                {isAuthenticated && (
                  <form onSubmit={handleReviewSubmit} className="rounded-2xl border border-slate-200 p-4 space-y-3">
                    <h3 className="font-semibold text-[#063B3B]">Write a review</h3>
                    <select
                      value={reviewForm.rating}
                      onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
                      className="rounded-lg border px-3 py-2"
                    >
                      {[5, 4, 3, 2, 1].map((n) => (
                        <option key={n} value={n}>{n} stars</option>
                      ))}
                    </select>
                    <textarea
                      value={reviewForm.comment}
                      onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                      placeholder="Your review..."
                      className="w-full rounded-lg border px-3 py-2"
                      rows={3}
                    />
                    <button type="submit" className="rounded-lg bg-[#063B3B] px-4 py-2 text-white text-sm">
                      Submit Review
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>

        <aside>
          <div className="rounded-4xl bg-white p-8 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Price</p>
                <p className="mt-2 text-3xl font-semibold text-[#063B3B]">${course.price}</p>
              </div>
              {isEnrolled ? (
                <button
                  type="button"
                  disabled
                  className="rounded-full bg-green-600 px-6 py-3 text-sm font-semibold text-white transition opacity-80 cursor-not-allowed"
                >
                  ✓ Already Enrolled
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleEnroll}
                  disabled={enrolling}
                  className="rounded-full bg-[#063B3B] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0a5c52] disabled:opacity-60"
                >
                  {enrolling ? 'Enrolling...' : course.price > 0 ? 'Add to Cart' : 'Enroll Now'}
                </button>
              )}
            </div>
            <div className="mt-8 space-y-4">
              <h3 className="text-lg font-semibold text-[#063B3B]">What You&apos;ll Learn</h3>
              <ul className="space-y-3 text-sm text-slate-600">
                {(course.whatYouLearn || []).map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-[#063B3B]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default CourseDetails
