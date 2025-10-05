import React from 'react'
import "./navbar.css"
const Navbar = () => {
  return (
    <div className="navbar">
        <img src="src/assets/NNPC.png" alt="" />
        <ul>
            <li>Who we are</li>
            <li>Investors</li>
            <li>Sutainability</li>
            <li>Our Businesses</li>
            <li>Insights</li>
        </ul>
        <div className="btns">
            <button className="contact-us">
                Contact Us
            </button>
            <button className='arrowBtn'>
                Arrow
            </button>
        </div>
    </div>
    
  )
}

export default Navbar