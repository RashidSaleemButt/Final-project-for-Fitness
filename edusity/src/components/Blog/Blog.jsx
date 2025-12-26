import React, { useRef, useState } from 'react'
import './Blog.css' 
import Next_icon from '../../assets/next-icon.png'
import Back_icon from '../../assets/back-icon.png'
import User_1 from '../../assets/user-1.png'  
import User_2 from '../../assets/user-2.png'    
import User_3 from '../../assets/user-3.png'    
import User_4 from '../../assets/user-4.png'    

const Blog = () => {
  const slider = useRef();
  const [tx, setTx] = useState(0);

  const sildeForward = () => {    
    if (tx > -75) { // 4 slides, each -25%
      setTx(tx - 25);
    }
  };

  const slideBackward = () => {
    if (tx < 0) {
      setTx(tx + 25);
    }
  };

  // Update the transform style on every render
  React.useEffect(() => {
    if (slider.current) {
      slider.current.style.transform = `translateX(${tx}%)`;
    }
  }, [tx]);

  return (
    <div className='blog'>
      <img src={Next_icon} alt='' className='next-btn' onClick={sildeForward}/>
      <img src={Back_icon} alt='' className='back-btn' onClick={slideBackward}/>
      <div className="slider">
        <ul ref={slider}>
          <li>
            <div className='slide'>
              <div className='user-info'>
                <img src={User_1} alt=''/>
                <div>
                  <h3>John Deo</h3>
                  <span>FITNESS</span>
                </div>
              </div>
              <p>The website is super easy to navigate.I found all the workout plans and membership details in just a few clicks!</p>
            </div>
          </li>
          <li>
            <div className='slide'>
              <div className='user-info'>
                <img src={User_2} alt=''/>
                <div>
                  <h3>Alexa</h3>
                  <span>FITNESS</span>
                </div>
              </div>
              <p>Very professional design. The site gives complete information about services, trainers, and diet plans. Loved it!</p>
            </div>
          </li>
          <li>
            <div className='slide'>
              <div className='user-info'>
                <img src={User_3} alt=''/>
                <div>
                  <h3>Rony Colmen</h3>
                  <span>FITNESS</span>
                </div>
              </div>
              <p>I really like how clean and motivating the website looks. It instantly gave me the push to join the gym!</p>
            </div>
          </li>
          <li>
            <div className='slide'>
              <div className='user-info'>
                <img src={User_4} alt=''/>
                <div>
                  <h3>Jack </h3>
                  <span>FITNESS</span>
                </div>
              </div>
              <p>Fast, simple, and informative. This website makes it easy for anyone to start their fitness journey.</p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default Blog