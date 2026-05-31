import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import { createCheckoutSession } from '../api/orders'
import { ApiError } from '../api/client'

const Checkout = () => {
  const { items, total } = useCart()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handlePay = async () => {
    setError('')
    setLoading(true)

    try {
      const courseIds = items.map((course) => course.id)
      const result = await createCheckoutSession(courseIds)

      if (result.free) {
        navigate('/my-learnings')
        return
      }

      if (result.url) {
        window.location.assign(result.url)
        return
      }

      setError('Unable to start Stripe checkout')
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Checkout failed')
    } finally {
      setLoading(false)
    }
  }

  if (items.length === 0) {
    return (
      <section className="bg-[#DDE7E4] py-20 min-h-[60vh] text-center">
        <p className="text-gray-600">Nothing to checkout.</p>
      </section>
    )
  }

  return (
    <section className="bg-[#DDE7E4] py-12 min-h-[60vh]">
      <div className="container mx-auto max-w-lg px-4">
        <h1 className="text-3xl font-bold text-[#063B3B] mb-6">Checkout</h1>
        <div className="rounded-2xl bg-white p-6 shadow-lg">
          <p className="text-gray-600 mb-4">{items.length} course(s) — Total: ${total}</p>
          <ul className="mb-6 space-y-2 border-t border-gray-100 pt-4">
            {items.map((course) => (
              <li key={course.id} className="flex items-center justify-between text-sm text-gray-700">
                <span className="truncate pr-4">{course.title}</span>
                <span className="font-medium">${course.price}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm text-gray-500 mb-6">
            You will be redirected to Stripe to complete payment securely.
          </p>
          {error && (
            <p className="mb-4 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-600" role="alert">
              {error}
            </p>
          )}
          <button
            type="button"
            onClick={handlePay}
            disabled={loading}
            className="w-full rounded-lg bg-[#063B3B] py-3 text-sm font-medium text-white hover:bg-[#0A5C52] disabled:opacity-60"
          >
            {loading ? 'Redirecting to Stripe...' : `Pay $${total} with Stripe`}
          </button>
        </div>
      </div>
    </section>
  )
}

export default Checkout
