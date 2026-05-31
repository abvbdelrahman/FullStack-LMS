import { Component } from 'react'
import { Link } from 'react-router-dom'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="flex min-h-[60vh] items-center justify-center bg-[#DDE7E4] px-4 py-20">
          <div className="max-w-md rounded-3xl bg-white p-10 text-center shadow-lg">
            <h1 className="text-2xl font-bold text-[#063B3B]">Something went wrong</h1>
            <p className="mt-3 text-gray-600">
              An unexpected error occurred. Please refresh or return home.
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

    return this.props.children
  }
}

export default ErrorBoundary
