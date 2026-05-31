import { apiRequest } from './client'

export const fetchCourseReviews = (courseId) =>
  apiRequest(`/reviews/course/${courseId}`)

export const createReview = (courseId, payload) =>
  apiRequest(`/reviews/course/${courseId}`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
