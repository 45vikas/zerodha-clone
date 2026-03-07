import React from "react";

function Education() {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-6">
          <img src="media/images/education.svg" alt="education" style={{width:"70%"}}/>
        </div>
        <div className="col-6">
          <h1 className="mb-3 fs-2">Free and open market education</h1>
          <p>
           Visit the largest online market education book in the world covering everthings from the basic to adavnced trading.
          </p>
          <a href="/verify" style={{ textDecoration: "none" }}>
            Verify
            <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>

          <p className="mt-5">
            TradingQ&A , the most active trading and investment community in india for all your market related query.
          </p>
          <a href="/trading" style={{ textDecoration: "none" }}>
            TradingQ&A
            <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Education;
