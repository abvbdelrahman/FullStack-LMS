import { apiRequest } from './client'

export const createCheckoutSession = (courseIds) =>
  apiRequest('/orders/checkout-session', {
    method: 'POST',
    body: JSON.stringify({ courseIds }),
  })

export const verifyCheckoutSession = (sessionId) =>
  apiRequest(`/orders/verify-session/${sessionId}`)

export const fetchMyOrders = () => apiRequest('/orders')
