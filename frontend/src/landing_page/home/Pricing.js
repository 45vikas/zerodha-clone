import React from "react";

function Pricing() {
  return (
    <div className="container">
      <div className="row">
        <div className="col-4">
          <h1 className="mb-3 fs-2">Unbeatable pricing</h1>
          <p>
            We pioneered the concept of discount broking and price transperancy
            in India. Flat fees and no hidden charges.
          </p>
          <a href="" style={{ textDecoration: "none" }}>
            See pricing
            <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
        </div>
        {/* col-2 is empty as it create gap between the two div */}
        <div className="col-2"></div>
        <div className="col-6 mb-5">
            <div className="row text-center">
                <div className="col border p-3">
                    <h1 className="mb-3">&#8377;0</h1>
                    <p>Free equity delevery and <br/> direct mutual funds</p>
                </div>
                <div className="col border p-3 ">
                    <h1 className="mb-3">&#8377;25</h1>
                    <p>Interaday and f&O</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
