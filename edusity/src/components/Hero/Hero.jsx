import React from 'react'
import './Hero.css'
import dark_arrow from '../../assets/dark-arrow.png'

const Hero = () => {
  return (
    <div className='hero container'>
      <div className='hero-text'>
        <h1>Join Us To Build Your Best Physique</h1>
        <p>A well-known platform dedicated to shaping your body, managing your fitness, and guiding you toward a healthier lifestyle.<br /> Together, we’ll help you achieve your dream physique and make your life stronger, fitter, and better.</p>
        <button className='btn'>Get Started <img src={dark_arrow} alt="" /> </button>
      </div>
    </div>
  )
}

export default Hero
