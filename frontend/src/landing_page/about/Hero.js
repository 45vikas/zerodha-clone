import React from "react";
function About() {
  return (
    <div className="container">
      <div className="row p-5 mb-5 mt-5">
        <h1 className="fs-2 text-center " style={{ color: "gray" , fontSize:"1.2em" }}>
          We pioneered the discount broking model in India.
          <br /> Now , We are breaking ground with our technology.
        </h1>
      </div>

      <div className="row p-5 mt-5 border-top " style={{lineHeight:"1.8"}}>
        <div className="col-6 p-5 ">
          <h1 className="about-heading">About Zerodha</h1>

          <p className="about-para">
            Zerodha is India’s largest retail stockbroker and a pioneer in
            discount broking. Our mission is to make trading and investing
            accessible, affordable, and transparent for everyone.
          </p>

          <h2 className="about-heading">Our Mission</h2>
          <p className="about-para">
            To break barriers in financial markets by offering low-cost
            brokerage, powerful technology, and complete transparency.
          </p>

          <h2 className="about-heading">What Makes Us Different</h2>
          <ul className="about-para">
            <li>Zero brokerage on equity delivery</li>
            <li>Flat ₹20 per trade</li>
            <li>Advanced trading platforms</li>
            <li>No hidden charges</li>
          </ul>

          <h2 className="about-heading">Our Vision</h2>
          <p className="about-para">
            To build India’s most trusted financial services ecosystem through
            innovation and trust.
          </p>
        </div>
        <div className="col-6 p-5">
          <p className="about-para">
            Zerodha is India’s leading discount brokerage firm, revolutionizing
            the financial services industry through technology and transparency.
            Since our inception, we have focused on eliminating unnecessary
            costs and simplifying investing for millions of Indians. We are
            committed to empowering retail investors by providing powerful
            tools, educational resources, and fair pricing — all in one seamless
            ecosystem.
          </p>

          <p className="about-para">
            What started as a small bootstrapped company has now grown into one
            of India’s largest stockbroking platforms. Through continuous
            innovation and customer trust, Zerodha has: Built a strong community
            of active investors Reduced brokerage costs across the industry
            Inspired fintech innovation in India Helped millions begin their
            wealth creation journey Our growth reflects our customers' trust and
            our commitment to transparency
          </p>
          <h2 className="about-heading">Our Values</h2>
        <ul className="about-para">
          <li>Transparency</li>
          <li>Integrity</li>
          <li>Innovation</li>
          <li>Customer First</li>
          <li>Long-Term Vision</li>
        </ul>
        </div>
      </div>
    </div>
  );
}

export default About;
