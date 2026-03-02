import React from "react"
import { Routes, Route } from "react-router-dom"

import Home from "./Pages/Home"
import ServicesPage from "./Pages/ServicesPage"
import AboutPage from "./Pages/Aboutpage"
import PricingPage from "./Pages/PricingPage"
import ContactPage from "./Pages/ContactPage"
import Navbar from "./Components/Navbar"
import Footer from "./Components/Footer"

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App