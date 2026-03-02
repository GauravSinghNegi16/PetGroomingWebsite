import React from 'react'
import Navbar from '../Components/Navbar'
import Hero from '../Components/Hero'
import TrustBar from '../Components/TrustBar'
import Services from '../Components/Services'
import About from '../Components/About'
import Testimonials from '../Components/testimonials'
import Pricing from '../Components/Pricing'
import FinalCTA from '../Components/FinalCTA'
import Contact from '../Components/Contact'
import Footer from '../Components/Footer'

const Home = () => {
    return (
        <div>
            <Hero />
            <TrustBar />
            <Services />
            <About />
            <Testimonials />
            <Pricing />
            <FinalCTA />
            <Contact />
        </div>
    )
}

export default Home