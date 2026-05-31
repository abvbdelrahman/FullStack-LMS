import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { verifyCheckoutSession } from '../api/orders'
import { useCart } from '../hooks/useCart'
import { ApiError } from '../api/client'

const CheckoutSuccess = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { clearCart } = useCart()
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')

  useEffect(() => {
    const sessionId = searchParams.get('session_id')

    if (!sessionId) {
      queueMicrotask(() => {
        setStatus('error')
        setError('Missing Stripe session ID.')
      })
      return
    }

    let cancelled = false

    const verify = async () => {
      try {
        const result = await verifyCheckoutSession(sessionId)
        if (cancelled) return

        if (result.paid) {
          clearCart()
          setStatus('success')
          return
        }

        setStatus('pending')
      } catch (err) {
        if (cancelled) return
        setStatus('error')
        setError(err instanceof ApiError ? err.message : 'Could not verify payment')
      }
    }

    verify()

    return () => {
      cancelled = true
    }
  }, [searchParams, clearCart])

  if (status === 'loading') {
    return (
      <section className="bg-[#DDE7E4] py-20 min-h-[60vh] text-center">
        <p className="text-gray-600">Confirming your payment...</p>
      </section>
    )
  }

  if (status === 'pending') {
    return (
      <section className="bg-[#DDE7E4] py-20 min-h-[60vh]">
        <div className="container mx-auto max-w-lg px-4 text-center">
          <h1 className="text-3xl font-bold text-[#063B3B]">Payment processing</h1>
          <p className="mt-4 text-gray-600">
            Stripe is still processing your payment. Refresh this page in a moment.
          </p>
        </div>
      </section>
    )
  }

  if (status === 'error') {
    return (
      <section className="bg-[#DDE7E4] py-20 min-h-[60vh]">
        <div className="container mx-auto max-w-lg px-4 text-center">
          <h1 className="text-3xl font-bold text-[#063B3B]">Payment verification failed</h1>
          <p className="mt-4 text-red-600">{error}</p>
          <Link to="/cart" className="mt-6 inline-block text-[#136e61] font-medium hover:underline">
            Back to cart
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-[#DDE7E4] py-20 min-h-[60vh]">
      <div className="container mx-auto max-w-lg px-4 text-center">
        <h1 className="text-3xl font-bold text-[#063B3B]">Payment successful</h1>
        <p className="mt-4 text-gray-600">Your courses are now available in My Learnings.</p>
        <button
          type="button"
          onClick={() => navigate('/my-learnings')}
          className="mt-8 rounded-lg bg-[#063B3B] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#0A5C52]"
        >
          Go to My Learnings
        </button>
      </div>
    </section>
  )
}

export default CheckoutSuccess
