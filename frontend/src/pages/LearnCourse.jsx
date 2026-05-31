import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { completeLesson } from '../api/enrollments'
import { fetchLearningCourse } from '../api/courses'
import { ApiError } from '../api/client'
import PageMeta from '../components/PageMeta'

const flattenLessons = (sections = []) =>
  sections.flatMap((section, sectionIndex) =>
    (section.items || []).map((lesson, lectureIndex) => ({
      ...lesson,
      sectionTitle: section.title,
      sectionIndex,
      lectureIndex,
      key: `${sectionIndex}:${lectureIndex}`,
    }))
  )

const LearnCourse = () => {
  const { id } = useParams()
  const [course, setCourse] = useState(null)
  const [enrollment, setEnrollment] = useState(null)
  const [activeKey, setActiveKey] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const lessons = useMemo(() => flattenLessons(course?.sections), [course])
  const activeLesson = lessons.find((lesson) => lesson.key === activeKey) || lessons[0]
  const completedLessons = enrollment?.completedLessons || []
  const isCompleted = activeLesson ? completedLessons.includes(activeLesson.key) : false

  useEffect(() => {
    let cancelled = false

    const load = async () => {
      try {
        const data = await fetchLearningCourse(id)
        if (cancelled) return

        const flatLessons = flattenLessons(data.course.sections)
        const firstIncomplete =
          flatLessons.find((lesson) => !data.enrollment?.completedLessons?.includes(lesson.key)) ||
          flatLessons[0]

        setCourse(data.course)
        setEnrollment(data.enrollment)
        setActiveKey(firstIncomplete?.key || '')
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof ApiError ? err.message : 'Could not load course lessons')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()

    return () => {
      cancelled = true
    }
  }, [id])

  const handleComplete = async () => {
    if (!activeLesson || isCompleted || saving) return

    setSaving(true)
    try {
      const updated = await completeLesson(id, {
        sectionIndex: activeLesson.sectionIndex,
        lectureIndex: activeLesson.lectureIndex,
      })
      setEnrollment(updated)
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not update progress')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <section className="min-h-[60vh] bg-[#DDE7E4] py-20 text-center text-gray-600">
        Loading lessons...
      </section>
    )
  }

  if (error && !course) {
    return (
      <section className="min-h-[60vh] bg-[#DDE7E4] py-20">
        <div className="container mx-auto max-w-xl px-4 text-center">
          <h1 className="text-3xl font-bold text-[#063B3B]">Lessons unavailable</h1>
          <p className="mt-4 text-red-600">{error}</p>
          <Link to="/my-learnings" className="mt-6 inline-block text-[#136e61] hover:underline">
            Back to my learning
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="min-h-screen bg-[#DDE7E4] py-8">
      <PageMeta title={`Learn ${course.title}`} description={course.description} />
      <div className="container mx-auto grid gap-6 px-4 lg:grid-cols-[1fr,360px]">
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="bg-[#063B3B] p-5 text-white">
            <p className="text-sm text-[#B8F3E5]">{activeLesson?.sectionTitle}</p>
            <h1 className="mt-2 text-2xl font-semibold">{activeLesson?.title || activeLesson?.label}</h1>
          </div>

          {activeLesson?.videoUrl ? (
            <video
              key={activeLesson.key}
              src={activeLesson.videoUrl}
              poster={activeLesson.thumbnailUrl}
              controls
              preload="metadata"
              onEnded={handleComplete}
              className="aspect-video w-full bg-black"
            />
          ) : (
            <div className="flex aspect-video items-center justify-center bg-slate-900 px-6 text-center text-white">
              No video uploaded for this lesson yet.
            </div>
          )}

          <div className="space-y-5 p-6">
            {error && <p className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-600">{error}</p>}
            <p className="leading-7 text-slate-600">
              {activeLesson?.description || 'No lesson description available.'}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleComplete}
                disabled={isCompleted || saving}
                className="rounded-lg bg-[#063B3B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0A5C52] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isCompleted ? 'Completed' : saving ? 'Saving...' : 'Mark Complete'}
              </button>
              <span className="text-sm font-medium text-[#063B3B]">
                Progress: {enrollment?.progress || 0}%
              </span>
            </div>
          </div>
        </div>

        <aside className="rounded-2xl bg-white p-5 shadow-sm">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-[#063B3B]">{course.title}</h2>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-[#063B3B]"
                style={{ width: `${enrollment?.progress || 0}%` }}
              />
            </div>
          </div>

          <div className="space-y-4">
            {(course.sections || []).map((section, sectionIndex) => (
              <div key={sectionIndex}>
                <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
                  {section.title}
                </h3>
                <div className="space-y-2">
                  {(section.items || []).map((lesson, lectureIndex) => {
                    const lessonKey = `${sectionIndex}:${lectureIndex}`
                    const selected = activeKey === lessonKey
                    const completed = completedLessons.includes(lessonKey)

                    return (
                      <button
                        key={lessonKey}
                        type="button"
                        onClick={() => setActiveKey(lessonKey)}
                        className={`w-full rounded-xl border px-3 py-3 text-left text-sm transition ${
                          selected
                            ? 'border-[#063B3B] bg-[#063B3B] text-white'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-[#063B3B]'
                        }`}
                      >
                        <span className="block font-semibold">{lesson.title || lesson.label}</span>
                        <span className={selected ? 'text-[#B8F3E5]' : 'text-slate-500'}>
                          {completed ? 'Completed' : lesson.duration || 'Lesson'}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  )
}

export default LearnCourse
