import { Link } from "react-router-dom"
export default function Navbar() {
  return (
    <header className="bg-white border-b shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-16 flex items-center justify-between">
          {/* LEFT: Logo */}
          <button className="bg-indigo-600 text-white text-sm px-5 py-2 rounded-full hover:bg-indigo-700 transition">
              CA MONK
            </button>
 
          {/* CENTER: Navigation */}

          {/* CENTER: Navigation with equal spacing */}
           <Link to="/about" className="hover:text-black">About Us</Link>
            <Link to="/careers" className="hover:text-black">Careers</Link>
          <Link to="/" className="hover:text-black">Blog</Link>

          {/* RIGHT: CTA */}
          <div className="flex items-center gap-4">
            <button className="hidden sm:block text-sm text-gray-600 hover:text-black">
              Sign in
            </button>

            <button className="bg-indigo-600 text-white text-sm px-5 py-2 rounded-full hover:bg-indigo-700 transition">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
