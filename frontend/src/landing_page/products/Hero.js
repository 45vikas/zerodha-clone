import React from "react";
function Hero() {
  return (
    <div className="container">
      <div className="row text-center mt-5 p-3">
        <h1 className="fs-2">Technology</h1>
        <h3 className="text-muted mt-2 fs-5">Sleek, modern and intuitive trading plateforms </h3>
        <p className="mt-2">
          Check out our{" "}
          <a href="" style={{ textDecoration: "none" }}>
            investement offerings
          </a>{" "}
          <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
        </p>
      </div>
    </div>
  );
}

export default Hero;
