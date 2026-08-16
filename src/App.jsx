import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import About from "./pages/About"
import Models from "./pages/Models"
import Testimonials from "./pages/Testimonials"
import AddCar from "./components/AddCar"

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/models" element={<Models />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/add-car" element={<AddCar />} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App
