import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronDown, Menu, X, ShoppingCart } from 'lucide-react'
import Search from './Search'
import { useAuth } from '../hooks/useAuth'
import { useCart } from '../hooks/useCart'

const Nav = () => {
  const { user, isAuthenticated, logout } = useAuth()
  const { count } = useCart()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)

  const avatarSrc =
    user?.avatar ||
    "data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Crect width=%27100%27 height=%27100%27 fill=%27%230A5C52%27/%3E%3Ccircle cx=%2750%27 cy=%2738%27 r=%2716%27 fill=%27%23ffffff%27/%3E%3Cpath d=%27M20 88c0-16 13-26 30-26s30 10 30 26z%27 fill=%27%23ffffff%27/%3E%3C/svg%3E"

  return (
    <nav className="bg-[#DDE7E4] px-6 md:px-16 py-4" aria-label="Main navigation">
      <div className="flex items-center justify-between gap-4">
        <Link to="/home" className="text-2xl font-bold text-[#136e61] md:text-3xl shrink-0">
          KnowledgePulse
        </Link>

        <div className="hidden lg:block flex-1 max-w-md mx-4">
          <Search nav />
        </div>

        <ul className="hidden md:flex items-center gap-6 text-[#136e61] font-medium">
          <li>
            <Link to="/courses" className="hover:text-[#063B3B] transition">
              Courses
            </Link>
          </li>
          <li className="relative group">
            <button
              type="button"
              className="flex items-center gap-1 hover:text-[#063B3B] transition cursor-pointer"
              aria-haspopup="true"
              aria-expanded="false"
            >
              Pages
              <ChevronDown size={18} aria-hidden />
            </button>
            <div className="absolute top-8 left-0 bg-white shadow-lg rounded-xl py-3 w-44 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all z-50">
              <Link to="/teachers" className="block px-4 py-2 text-[#136e61] hover:bg-[#DDE7E4]">
                Teachers
              </Link>
              <Link to="/blogs" className="block px-4 py-2 text-[#136e61] hover:bg-[#DDE7E4]">
                Blogs
              </Link>
              <Link to="/faq" className="block px-4 py-2 text-[#136e61] hover:bg-[#DDE7E4]">
                FAQ
              </Link>
            </div>
          </li>
          <li>
            <Link to="/about" className="hover:text-[#063B3B] transition">
              About
            </Link>
          </li>
        </ul>

        <div className="flex items-center gap-3">
          <Link
            to="/cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#136e61]"
            aria-label={`Cart, ${count} items`}
          >
            <ShoppingCart size={20} />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#063B3B] text-xs text-white">
                {count}
              </span>
            )}
          </Link>

          {isAuthenticated ? (
            <>
              <Link to="/my-learnings" className="hidden md:block">
                <img
                  src={avatarSrc}
                  alt={user.name}
                  className="h-10 w-10 rounded-full object-cover ring-2 ring-[#136e61]/30"
                />
              </Link>
              <button
                type="button"
                onClick={() => {
                  logout()
                  navigate('/home')
                }}
                className="hidden md:inline-block text-sm text-[#136e61] hover:text-[#063B3B]"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="hidden md:inline-block bg-[#136e61] text-white px-5 py-2.5 rounded-full hover:bg-[#0A4B4B] text-sm font-medium"
            >
              Sign In
            </Link>
          )}

          <button
            type="button"
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#136e61]"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden mt-4 rounded-xl bg-white p-4 shadow-lg">
          <div className="mb-4 lg:hidden">
            <Search nav />
          </div>
          <ul className="space-y-3 text-[#136e61] font-medium">
            <li><Link to="/courses" onClick={() => setMobileOpen(false)}>Courses</Link></li>
            <li><Link to="/teachers" onClick={() => setMobileOpen(false)}>Teachers</Link></li>
            <li><Link to="/blogs" onClick={() => setMobileOpen(false)}>Blogs</Link></li>
            <li><Link to="/faq" onClick={() => setMobileOpen(false)}>FAQ</Link></li>
            <li><Link to="/about" onClick={() => setMobileOpen(false)}>About</Link></li>
            {isAuthenticated ? (
              <>
                <li><Link to="/my-learnings" onClick={() => setMobileOpen(false)}>My Learning</Link></li>
                <li>
                  <button type="button" onClick={() => { logout(); setMobileOpen(false) }}>Logout</button>
                </li>
              </>
            ) : (
              <li><Link to="/login" onClick={() => setMobileOpen(false)}>Sign In</Link></li>
            )}
          </ul>
        </div>
      )}
    </nav>
  )
}

export default Nav
