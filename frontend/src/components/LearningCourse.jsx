import { BookOpen } from 'lucide-react'
import { Link } from 'react-router-dom'

const LearningCourse = ({ course }) => {
  return (
    <article className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
      <img
        src={course.image}
        alt={course.title}
        className="h-44 w-full object-cover"
      />

      <div className="p-5">
        <div className="mb-4 flex items-center gap-3">
          <img
            src={course.instructor.avatar}
            alt={course.instructor.name}
            className="h-10 w-10 rounded-full object-cover"
          />
          <div>
            <h3 className="text-sm font-semibold text-[#063B3B]">
              {course.instructor.name}
            </h3>
            <p className="text-xs text-gray-500">{course.instructor.role}</p>
          </div>
        </div>

        <h2 className="text-lg font-bold leading-snug text-[#063B3B] line-clamp-2">
          {course.title}
        </h2>

        <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <BookOpen size={16} className="text-[#063B3B]" />
            <span>
              Lesson {course.currentLesson} of {course.totalLessons}
            </span>
          </div>
          <span className="font-semibold text-[#063B3B]">{course.progress}%</span>
        </div>

        <Link
          to={`/learn/${course.id}`}
          className="mt-5 block w-full rounded-lg bg-[#063B3B] py-2.5 text-center text-sm font-medium text-white transition hover:bg-[#0A5C52]"
        >
          Continue Course
        </Link>
      </div>
    </article>
  )
}

export default LearningCourse
