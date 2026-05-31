import { apiRequest } from './client'

export const fetchBlogs = () => apiRequest('/blogs')

export const fetchBlogById = (id) => apiRequest(`/blogs/${id}`)
