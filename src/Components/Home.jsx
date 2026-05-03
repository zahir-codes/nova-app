import React from 'react'
import Slider from "./Slider"
import Feature from './Feature'
import About from './About'
import Pricing from './Pricing'
import Contact from './Contact'

const Home = () => {
  return (
    <div>
        <Slider/>
        <Feature/>
        <About/>
        <Pricing/>
        <Contact/>
    </div>
  )
}

export default Home
