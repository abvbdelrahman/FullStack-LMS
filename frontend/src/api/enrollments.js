import { apiRequest } from './client'

export const fetchMyEnrollments = () => apiRequest('/enrollments/me')

export const enrollInCourse = (courseId) =>
  apiRequest('/enrollments', {
    method: 'POST',
    body: JSON.stringify({ courseId }),
  })

export const updateEnrollmentProgress = (id, payload) =>
  apiRequest(`/enrollments/${id}/progress`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })

export const completeLesson = (courseId, payload) =>
  apiRequest(`/enrollments/course/${courseId}/complete-lesson`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })
