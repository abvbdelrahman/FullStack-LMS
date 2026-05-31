import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import { useAuth } from '../hooks/useAuth'

const Cart = () => {
  const { items, removeFromCart, total } = useCart()
  const { isAuthenticated } = useAuth()

  if (items.length === 0) {
    return (
      <section className="bg-[#DDE7E4] py-20 min-h-[60vh]">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold text-[#063B3B]">Your Cart</h1>
          <p className="mt-4 text-gray-600">Your cart is empty.</p>
          <Link to="/courses" className="mt-6 inline-block text-[#136e61] font-medium hover:underline">
            Browse courses
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-[#DDE7E4] py-12 min-h-[60vh]">
      <div className="container mx-auto max-w-3xl px-4">
        <h1 className="text-3xl font-bold text-[#063B3B] mb-8">Your Cart</h1>
        <div className="space-y-4">
          {items.map((course) => (
            <div key={course.id} className="flex gap-4 rounded-2xl bg-white p-4 shadow-sm">
              <img src={course.image} alt="" className="h-20 w-28 rounded-lg object-cover" />
              <div className="flex-1">
                <h2 className="font-bold text-[#063B3B]">{course.title}</h2>
                <p className="text-sm text-gray-500">${course.price}</p>
              </div>
              <button
                type="button"
                onClick={() => removeFromCart(course.id)}
                className="text-sm text-red-500 hover:underline"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
        <div className="mt-8 flex items-center justify-between rounded-2xl bg-white p-6 shadow-sm">
          <span className="text-lg font-bold text-[#063B3B]">Total: ${total}</span>
          <Link
            to={isAuthenticated ? '/checkout' : '/login'}
            state={!isAuthenticated ? { from: { pathname: '/checkout' } } : undefined}
            className="rounded-lg bg-[#063B3B] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#0A5C52]"
          >
            Checkout
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Cart
