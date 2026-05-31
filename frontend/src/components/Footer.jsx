import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaDribbble,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import QuarCircle from "./QuarCircle";

const companyLinks = [
  { label: "About us", path: "/about" },
  { label: "Blog", path: "/blogs" },
  { label: "Contact us", path: "/page/contact-us" },
  { label: "Pricing", path: "/page/pricing" },
  { label: "Testimonials", path: "/testimonials" },
];

const supportLinks = [
  { label: "Help center", path: "/page/help-center" },
  { label: "Terms of service", path: "/page/terms-of-service" },
  { label: "Legal", path: "/page/legal" },
  { label: "Privacy policy", path: "/page/privacy-policy" },
  { label: "Status", path: "/page/status" },
];

const Footer = () => {
  const handleNewsletter = (e) => {
    e.preventDefault()
    const form = e.target
    const email = form.email?.value
    if (email) {
      alert(`Thanks for subscribing with ${email}!`)
      form.reset()
    }
  }

  return (
    <footer>
      {/* Newsletter Section */}
      <div className="relative bg-[#DDE7E4] overflow-hidden py-20 px-6">
        {/* Decorative Shapes */}
        <QuarCircle />

        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-[#0A3D3D]">
            <span className="relative inline-block px-1">
              <span className="relative z-10">Subscribe</span>
              <span
                aria-hidden
                className="pointer-events-none absolute -inset-x-2 -inset-y-1 rounded-full border-2 border-[#D6FF3E] rotate-[-3deg]"
              />
            </span>{' '}
            Our Newsletter
          </h2>

          <p className="text-gray-600 mt-4 leading-7">
            Join now to receive personalized recommendations
            from the full Coursera catalog.
          </p>

          <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row items-center justify-center mt-8 gap-3">
            <label htmlFor="newsletter-email" className="sr-only">Email for newsletter</label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              required
              placeholder="Enter your email"
              className="w-full sm:w-[320px] h-12 px-4 rounded-md outline-none bg-white text-gray-700 focus:ring-2 focus:ring-[#0A5C52]"
            />

            <button type="submit" className="h-12 px-6 rounded-md bg-[#0A5C52] text-white font-medium hover:bg-[#084941] transition duration-300">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Footer Content */}
      <div className="bg-[#063B3B] text-white px-6 md:px-16 py-14">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Left Section */}
            <div>
              <Link to={'/home'} className="text-2xl font-bold mb-5 block">
                KnowledgePulse
              </Link>

              <p className="text-gray-300 leading-7 max-w-xs text-sm">
                Join now to receive personalized
                recommendations from the full
                Coursera catalog.
              </p>

              {/* Social Icons */}
              <div className="flex items-center mt-6 gap-3">
                <a href="https://instagram.com" aria-label="Instagram" className="w-8 h-8 rounded-full border border-gray-500 flex items-center justify-center hover:bg-white hover:text-[#063B3B] transition duration-300">
                  <FaInstagram size={14} />
                </a>

                <a href="https://dribbble.com" aria-label="Dribbble" className="w-8 h-8 rounded-full border border-gray-500 flex items-center justify-center hover:bg-white hover:text-[#063B3B] transition duration-300">
                  <FaDribbble size={14} />
                </a>

                <a href="https://twitter.com" aria-label="Twitter" className="w-8 h-8 rounded-full border border-gray-500 flex items-center justify-center hover:bg-white hover:text-[#063B3B] transition duration-300">
                  <FaTwitter size={14} />
                </a>

                <a href="https://youtube.com" aria-label="YouTube" className="w-8 h-8 rounded-full border border-gray-500 flex items-center justify-center hover:bg-white hover:text-[#063B3B] transition duration-300">
                  <FaYoutube size={14} />
                </a>
              </div>
            </div>

            {/* Company */}
            <div>
              <h3 className="text-lg font-semibold mb-5">
                Company
              </h3>

              <ul className="space-y-3 text-gray-300 text-sm">
                {companyLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="hover:text-white transition duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-lg font-semibold mb-5">
                Support
              </h3>

              <ul className="space-y-3 text-gray-300 text-sm">
                {supportLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="hover:text-white transition duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-[#2D5A5A] mt-14 pt-5">
            <p className="text-gray-300 text-xs">
              Designed by Abdelrahman, 2026, All rights reserved
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;