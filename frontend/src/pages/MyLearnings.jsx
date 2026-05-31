import { useEffect, useState } from 'react'
import Title from '../components/Title'
import LearningCourse from '../components/LearningCourse'
import Controllers from '../components/Controllers'
import { fetchMyEnrollments } from '../api/enrollments'
import { useAuth } from '../hooks/useAuth'
import PageMeta from '../components/PageMeta'

const CARDS_PER_PAGE = 4

const MyLearnings = () => {
  const { user } = useAuth()
  const [enrollments, setEnrollments] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(0)

  useEffect(() => {
    fetchMyEnrollments()
      .then(setEnrollments)
      .catch(() => setEnrollments([]))
      .finally(() => setLoading(false))
  }, [])

  const courses = enrollments.map((e) => ({
    id: e.course.id,
    title: e.course.title,
    image: e.course.image,
    instructor: e.course.instructor,
    currentLesson: e.currentLesson,
    totalLessons: e.totalLessons,
    progress: e.progress,
  }))

  const start = page * CARDS_PER_PAGE
  const visibleCourses = courses.slice(start, start + CARDS_PER_PAGE)
  const greeting = user?.name ? `Good Morning ${user.name.split(' ')[0]}!` : 'Good Morning!'

  const next = () => {
    if ((page + 1) * CARDS_PER_PAGE < courses.length) setPage((p) => p + 1)
  }

  const prev = () => {
    if (page > 0) setPage((p) => p - 1)
  }

  return (
    <section className="bg-[#DDE7E4] py-8">
      <PageMeta title="My Learning" description="Your enrolled courses and progress" />
      <div className="container mx-auto px-4 md:px-8">
        <Title hero title="My Courses" subtitle={greeting} />

        <div className="relative mt-16 overflow-hidden">
          <div className="absolute right-0 top-0 h-16 w-16 rounded-bl-full bg-[#A8C7C1] opacity-80" />

          <h2 className="relative z-10 text-3xl font-bold text-[#063B3B]">
            My{' '}
            <span className="relative inline-block px-1">
              <span className="relative z-10">Learning</span>
              <span
                aria-hidden
                className="pointer-events-none absolute -inset-x-2 -inset-y-1 rounded-full border-2 border-[#D6FF3E] rotate-[-4deg]"
              />
            </span>
          </h2>

          {loading ? (
            <p className="mt-8 text-gray-600">Loading your courses...</p>
          ) : courses.length === 0 ? (
            <p className="mt-8 text-gray-600">
              You have not enrolled in any courses yet.{' '}
              <a href="/courses" className="text-[#136e61] font-medium hover:underline">
                Browse courses
              </a>
            </p>
          ) : (
            <>
              <div className="relative z-10 mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
                {visibleCourses.map((course) => (
                  <LearningCourse key={course.id} course={course} />
                ))}
              </div>
              <Controllers prev={prev} next={next} className="justify-start" />
            </>
          )}
        </div>
      </div>
    </section>
  )
}

export default MyLearnings
