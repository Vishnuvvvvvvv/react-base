
import './App.css'
import { Routes, Route } from "react-router-dom";
import MainLayout from './Layout/MainLayout'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Services from './pages/Services'

function App() {

  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        {/* <Route path="/menu" element={<Menu />} /> */}
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
      </Route>
    </Routes>
  )
}

export default App
