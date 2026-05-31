import { Link } from 'react-router-dom'

const CheckoutCancel = () => {
  return (
    <section className="bg-[#DDE7E4] py-20 min-h-[60vh]">
      <div className="container mx-auto max-w-lg px-4 text-center">
        <h1 className="text-3xl font-bold text-[#063B3B]">Payment cancelled</h1>
        <p className="mt-4 text-gray-600">
          No charge was made. Your cart is unchanged and you can try again when ready.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <Link
            to="/cart"
            className="rounded-lg bg-[#063B3B] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#0A5C52]"
          >
            Back to cart
          </Link>
          <Link to="/courses" className="text-[#136e61] font-medium hover:underline">
            Browse courses
          </Link>
        </div>
      </div>
    </section>
  )
}

export default CheckoutCancel
