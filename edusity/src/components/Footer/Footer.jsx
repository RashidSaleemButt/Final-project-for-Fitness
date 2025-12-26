import React from 'react';
import './Footer.css';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaHeart } from 'react-icons/fa';

const Footer = () => (
  <div className="footer">
    <div className="footer-social">
      <a href="https://www.facebook.com/rashid.butt.376043" target="_blank" rel="noopener noreferrer"><FaFacebookF /></a>
      <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
      <a href="https://www.instagram.com/rashid_butt._/" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
      <a href="https://www.linkedin.com/in/rashid-butt-11a854382/" target="_blank" rel="noopener noreferrer"><FaLinkedinIn /></a>
    </div>
    <div className="footer-desc">
      <h2>FITNESS HUB</h2>
      <p>
        Fitness Hub is your trusted partner for achieving your health and wellness goals.<br />
        We deliver quality training, motivation, and innovation for your fitness journey.
      </p>
    </div>
    <ul className="footer-links">
      <li><a href="#home">Home</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#program">Program</a></li>
      <li><a href="#course">Campus</a></li>
      <li><a href="#blog">Our Users</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
    <div className="footer-madeby">
      Made by FITNESS HUB <FaHeart className="footer-heart" />
    </div>
  </div>
);

export default Footer;