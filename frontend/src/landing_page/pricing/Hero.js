import React from "react";
function Hero() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 border-bottom text-center">
        <h1 className="mb-3">Pricing</h1>
        <h3 className="text-muted fs-5">
          Free equity investements and flat &#8377;20 traday and F&O trades.
        </h3>
        {/* col divide the width equally on 12th part of the screen */}
        <div className="row p-4 mt-5">
          <div className="col">
            <img src="media\images\pricingEquity.svg" />
            <h3>Free equity delivery</h3>
            <p className="text-muted">
              All equity investments (NSE , BEL), are absolutely free-- &#8377;0
              brokerage.{" "}
            </p>
          </div>
          <div className="col-4 p-4">
            <img src="media\images\intradayTrades.svg" />
            <h3>Intradey and F&O trades</h3>
            <p className="text-muted">
              Flat Rs. 20 or 0.03% (whichever is lower) per executed order on
              intradey trades across equity, equity, currency, and commodity
              trades across equity, currency, and commodity trades.
            </p>
          </div>
          <div className="col-4 p-4">
            <img src="media\images\pricingEquity.svg" />
            <h3>Free direct MF</h3>
            <p className="text-muted">
              Al direct mutual funds inestement are absolutely free -&#8377; 0
              brokerage.
            </p>
          </div>
        </div>
      </div>
     
      
    </div>
  );
}

export default Hero;
