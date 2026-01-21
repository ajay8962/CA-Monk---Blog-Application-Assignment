import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Footer from "./components/Footer"


export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<div className="p-10">About Us</div>} />
          <Route path="/careers" element={<div className="p-10">Careers</div>} />
          <Route path="/privacy" element={<div className="p-10">Privacy Policy</div>} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}
