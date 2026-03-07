import React from "react";
function Hero() {
  return (
   <section className="container-fluid" id="supportHero">
  
  <div className="p-4" id="supportWrapper">
    <h4>Support Portal</h4>
    <a href="/">Track Tickets</a>
  </div>

  <div className="row py-5 px-4" id="shape">

    <div className="col-6 px-4 ">
      <h1 className="fs-3 ">
        Search for an answer or browse help topics to create a ticket
      </h1>

      <input className="form-control my-3" 
             placeholder="Eg. how do I activate F&O.." />

      <div className="d-flex gap-3 flex-wrap">
        <a href="/">Track your opening</a>
        <a href="/">Track segment activation</a>
        <a href="/">Intraday margins</a>
        <a href="/">Kite user manual</a>
      </div>
    </div>

    <div className="col-6 px-4">
      <h1 className="fs-3">Featured</h1>
      <ol>
        <li>
          <a href="/">Current Takeovers and Delisting - January 2025</a>
        </li>
        <li>
          <a href="/">Latest Intraday leverages - MIS & CO</a>
        </li>
      </ol>
    </div>

  </div>
</section>
  );
}

export default Hero;
