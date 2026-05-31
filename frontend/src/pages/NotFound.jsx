import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-[#DDE7E4] px-4 py-20">
      <div className="max-w-md rounded-3xl bg-white p-10 text-center shadow-lg">
        <p className="text-sm font-medium uppercase tracking-widest text-[#136e61]">404</p>
        <h1 className="mt-2 text-3xl font-bold text-[#063B3B]">Page not found</h1>
        <p className="mt-3 text-gray-600">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/home"
          className="mt-6 inline-block rounded-lg bg-[#063B3B] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#0A5C52]"
        >
          Back to Home
        </Link>
      </div>
    </section>
  )
}

export default NotFound
