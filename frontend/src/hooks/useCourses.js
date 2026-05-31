import { useEffect, useState } from 'react'
import { fetchCoursesPage } from '../api/courses'
import coursesMock from '../data/courses'

export const useCourses = (params = {}) => {
  const { page, limit } = params
  const [courses, setCourses] = useState(coursesMock)
  const [pagination, setPagination] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false

    const load = async () => {
      setLoading(true)
      try {
        const data = await fetchCoursesPage({ page, limit })
        if (!cancelled) {
          setCourses(data.items || data)
          setPagination(data.pagination || null)
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message)
          setCourses(coursesMock)
          setPagination(null)
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [page, limit])

  return { courses, pagination, loading, error }
}
