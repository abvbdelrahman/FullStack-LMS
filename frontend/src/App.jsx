import { Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Nav from './components/Nav'
import Courses from './pages/Courses'
import Footer from './components/Footer'
import About from './pages/About'
import MeetOurTeachers from './pages/MeetOurTeachers'
import Blogs from './pages/Blogs'
import BlogDetails from './pages/BlogDetails'
import FAQ from './pages/FAQ'
import CourseDetails from './components/CourseDetails'
import StaticPage from './pages/StaticPage'
import Testimonial from './components/Testimonial'
import MyLearnings from './pages/MyLearnings'
import LearnCourse from './pages/LearnCourse'
import NotFound from './pages/NotFound'
import Login from './pages/Login'
import Register from './pages/Register'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import CheckoutSuccess from './pages/CheckoutSuccess'
import CheckoutCancel from './pages/CheckoutCancel'
import ErrorBoundary from './components/ErrorBoundary'
import ProtectedRoute from './components/ProtectedRoute'
import ScrollToTop from './components/ScrollToTop'

const staticRedirects = [
  'contact-us',
  'pricing',
  'help-center',
  'terms-of-service',
  'legal',
  'privacy-policy',
  'status',
]

function App() {
  return (
    <ErrorBoundary>
      <ScrollToTop />
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route
            path="/my-learnings"
            element={
              <ProtectedRoute>
                <MyLearnings />
              </ProtectedRoute>
            }
          />
          <Route
            path="/learn/:id"
            element={
              <ProtectedRoute>
                <LearnCourse />
              </ProtectedRoute>
            }
          />
          <Route path="/courses/:id" element={<CourseDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/teachers" element={<MeetOurTeachers />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/testimonials" element={<Testimonial />} />
          <Route path="/blogs/:id" element={<BlogDetails />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/page/:slug" element={<StaticPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<Cart />} />
          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />
          <Route
            path="/checkout/success"
            element={
              <ProtectedRoute>
                <CheckoutSuccess />
              </ProtectedRoute>
            }
          />
          <Route
            path="/checkout/cancel"
            element={
              <ProtectedRoute>
                <CheckoutCancel />
              </ProtectedRoute>
            }
          />
          {staticRedirects.map((slug) => (
            <Route
              key={slug}
              path={`/${slug}`}
              element={<Navigate to={`/page/${slug}`} replace />}
            />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </ErrorBoundary>
  )
}

export default App
