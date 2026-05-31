import { apiRequest } from './client'

const unwrapCourses = (data) => data.items || data

export const fetchCoursesPage = (params = {}) => {
  const searchParams = new URLSearchParams(params)
  const query = searchParams.toString()

  return apiRequest(`/courses${query ? `?${query}` : ''}`)
}

export const fetchCourses = (params = {}) => {
  return fetchCoursesPage(params).then(unwrapCourses)
}

export const fetchCourseById = (id) => apiRequest(`/courses/${id}`)

export const fetchLearningCourse = (id) => apiRequest(`/courses/${id}/learn`)

export const searchCourses = (q, params = {}) => {
  const searchParams = new URLSearchParams({ ...params, q })

  return apiRequest(`/courses/search?${searchParams.toString()}`).then(unwrapCourses)
}

export const searchCoursesPage = (q, params = {}) => {
  const searchParams = new URLSearchParams({ ...params, q })

  return apiRequest(`/courses/search?${searchParams.toString()}`)
}

export const createCourse = (course) =>
  apiRequest('/courses', {
    method: 'POST',
    body: JSON.stringify(course),
  })

export const updateCourse = (courseId, course) =>
  apiRequest(`/courses/${courseId}`, {
    method: 'PATCH',
    body: JSON.stringify(course),
  })

export const deleteCourse = (courseId) =>
  apiRequest(`/courses/${courseId}`, {
    method: 'DELETE',
  })

export const addCourseSection = (courseId, section) =>
  apiRequest(`/courses/${courseId}/sections`, {
    method: 'POST',
    body: JSON.stringify(section),
  })

export const updateCourseSection = (courseId, sectionIndex, section) =>
  apiRequest(`/courses/${courseId}/sections/${sectionIndex}`, {
    method: 'PATCH',
    body: JSON.stringify(section),
  })

export const deleteCourseSection = (courseId, sectionIndex) =>
  apiRequest(`/courses/${courseId}/sections/${sectionIndex}`, {
    method: 'DELETE',
  })

export const addCourseLecture = (courseId, sectionIndex, lecture) =>
  apiRequest(`/courses/${courseId}/sections/${sectionIndex}/lectures`, {
    method: 'POST',
    body: JSON.stringify(lecture),
  })

export const updateCourseLecture = (courseId, sectionIndex, lectureIndex, lecture) =>
  apiRequest(`/courses/${courseId}/sections/${sectionIndex}/lectures/${lectureIndex}`, {
    method: 'PATCH',
    body: JSON.stringify(lecture),
  })

export const deleteCourseLecture = (courseId, sectionIndex, lectureIndex) =>
  apiRequest(`/courses/${courseId}/sections/${sectionIndex}/lectures/${lectureIndex}`, {
    method: 'DELETE',
  })

export const uploadLectureVideo = (courseId, sectionIndex, lectureIndex, videoFile) => {
  const formData = new FormData()
  formData.append('video', videoFile)

  return apiRequest(`/courses/${courseId}/sections/${sectionIndex}/lectures/${lectureIndex}/video`, {
    method: 'POST',
    body: formData,
  })
}
