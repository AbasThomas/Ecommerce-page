import React from 'react'
import "./Footer.css"
function Footer() {
    let oilName = "BRENTOIL";
    let price = "$70.18";
    let price1 = "+0.90%";
    let price2 = "+1.30%";

  return (
      <div className="footer">

        <div className="left">
        
          <div className="nnpc-logo-box">
            <img src="src/assets/NNPC.png" alt=" " className="nnpc-footer" />
              <div className="nnpc-logo-textBox">
                <p>Energy for Today</p>
                <p>Energy for Tommorow</p>
              </div>
          </div>
          
          <div className="price-deflations">
             <div className="product-name">
                {oilName}
             </div>
             
             <div className="price-box">
                <div className="price">
                  {price}
                </div>
                <div className="priceUp1 priceUp">
                  {price1}
                </div>
                <div className="priceUp1 priceUp">
                  {price2}
                </div>
             </div>
          </div>
          <p className='footer-text'>© 2025 NNPC Limited.</p>
        </div>
      </div>
  )
}

export default Footer ; 