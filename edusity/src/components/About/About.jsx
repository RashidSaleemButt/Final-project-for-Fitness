import React from 'react'
import './About.css'
import About_img from '../../assets/About.png'
import Play_icon from '../../assets/Play-icon.png'

const About = ({setPlayState}) => {
  return (
    <div className='about'>
      <div className='about-left'>
        <img src={About_img} alt="" className='about-img' />
        <img src={Play_icon} alt="" className='Play-icon' onClick={()=> {setPlayState(true)}}/>
      </div>
      <div className='about-right'>
        <h3>ABOUT EXERCISE</h3>
        <h2>Struggle Today, Strenght Tomorrow</h2>
        <p>The gym is more than just a place to lift weights, it’s where discipline meets growth. Every rep, every drop of sweat, and every moment of struggle pushes you closer to a stronger, healthier version of yourself. The motivation comes from knowing that the effort you put in today builds the strength and confidence you’ll carry tomorrow.</p>
        <p>A workout isn’t just about building muscles, it’s about building character. Each session is a step toward better health, more energy, and greater confidence. The effort you put in today, no matter how small, adds up over time and transforms both your body and mind. Stay consistent, stay motivated, and let every workout bring you closer to your strongest self.</p>
        <p>A good diet is the fuel that powers your workouts and shapes your results. What you eat determines how strong, energetic, and focused you feel. Consistency in healthy eating builds discipline, supports recovery, and turns hard work in the gym into real progress. Remember your body becomes what you feed it.</p>
      </div>
    </div>
  )
}

export default About
