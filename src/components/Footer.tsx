import { Link } from "react-router-dom"

export default function Footer() {
  return (
    <footer className="bg-white border-t">
      <div className="max-w-7xl mx-auto px-6 py-16">

        {/* Top Grid */}
        <div className="flex grid-cols-1 lg:grid-cols-5 gap-12">

          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 font-bold text-xl">
              <span className="w-3 h-3 bg-indigo-600 rounded-sm"></span>
              CA MONK
            </div>

            <p className="text-sm text-gray-500 mt-4 max-w-md">
              CA Monk is a modern learning and career platform for Chartered
              Accountancy aspirants and professionals.
            </p>

            {/* Social Icons */}
            <div className="flex gap-4 mt-6">
              <a href="#" aria-label="LinkedIn" className="hover:text-black">
                {/* LinkedIn SVG */}
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M4.98 3.5c0 1.38-1.11 2.5-2.48 2.5S0 4.88 0 3.5 1.11 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8.98h4.56V24H.22zM8.98 8.98h4.38v2.05h.06c.61-1.16 2.1-2.38 4.32-2.38 4.62 0 5.48 3.04 5.48 6.98V24h-4.56v-6.87c0-1.64-.03-3.75-2.29-3.75-2.29 0-2.64 1.79-2.64 3.63V24H8.98z"/>
                </svg>
              </a>

              <a href="#" aria-label="Twitter" className="hover:text-black">
                {/* Twitter/X SVG */}
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 001.88-2.38 8.59 8.59 0 01-2.72 1.04A4.28 4.28 0 0016.11 4c-2.38 0-4.31 1.93-4.31 4.3 0 .34.04.67.11.98-3.58-.18-6.77-1.9-8.9-4.51a4.28 4.28 0 00-.58 2.16c0 1.49.76 2.8 1.91 3.57a4.25 4.25 0 01-1.95-.54v.06c0 2.08 1.48 3.82 3.44 4.21a4.3 4.3 0 01-1.94.07c.55 1.7 2.14 2.94 4.03 2.98A8.6 8.6 0 012 19.54 12.14 12.14 0 008.29 21c7.55 0 11.68-6.25 11.68-11.66 0-.18 0-.35-.01-.53A8.35 8.35 0 0022.46 6z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-sm font-semibold mb-4">Platform</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><Link to="/" className="hover:text-black">Home</Link></li>
              <li><Link to="/jobs" className="hover:text-black">Job Board</Link></li>
              <li><Link to="/events" className="hover:text-black">Events</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold mb-4">Company</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><Link to="/about" className="hover:text-black">About Us</Link></li>
              <li><Link to="/careers" className="hover:text-black">Careers</Link></li>
              <li><Link to="/" className="hover:text-black">Blog</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold mb-4">Legal</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><Link to="/privacy" className="hover:text-black">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-black">Terms</Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t mt-14 pt-6 flex flex-col md:flex-row justify-between text-sm text-gray-500">
          <p>© 2024 CA Monk. All rights reserved.</p>
          <p>Privacy Policy</p>
          <p>Terms of Services</p>
        </div>

      </div>
    </footer>
  )
}
