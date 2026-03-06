import React from "react";

function Footer() {
  return (
    <footer
      className="border-top"
      style={{ backgroundColor: "rgb(250, 250, 250" }}
    >
      <div className="container  mt-3">
        <div className="row">
          <div className="col">
            <img src="media/images/logo.svg" style={{ width: "50%" }} />
            <p className="privacy">
              &copy; 2010 - 2026 , Not Zerodha broking Ltd. <br /> All right
              reserved.
            </p>
          </div>

          <div className="col option">
            <p>Company</p>

            <a href="">About</a>
            <a href="">Products</a>

            <a href="">Pricing</a>

            <a href="">Referrals programme</a>

            <a href="">careers</a>

            <a href="">Zerodha tech</a>

            <a href="">Press & media</a>

            <a href="">Zerodha cares </a>

            <a href="">Zerodha tech</a>
          </div>

          <div className="col option">
            <p>Support</p>
            <a href="">Contact</a>

            <a href="">Support portal</a>

            <a href="">Z-Connect blog</a>

            <a href="">List of changes</a>

            <a href="">Download and resources</a>
          </div>

          <div className="col option">
            <p>Account</p>
            <a href="">Open an account</a>

            <a href="">Fund transfer</a>

            <a href="">60 day challenge</a>
          </div>
        </div>
        <div
          className="mt-5 text-muted border-top p-3"
          style={{ fontSize: "14px" }}
        >
          <p>
            Zerodha is India’s leading discount brokerage platform, offering
            low-cost trading and investment solutions for individuals and
            institutions. With a mission to simplify investing, Zerodha provides
            powerful tools and a seamless trading experience for stocks,
            commodities, derivatives, and mutual funds.
          </p>

          <p>
            Our vision is to make financial markets accessible, transparent, and
            affordable for everyone. We believe in empowering investors through
            technology-driven platforms, educational resources, and
            user-friendly tools that help make better financial decisions.
          </p>

          <p>
            Zerodha offers a modern and intuitive trading platform with advanced
            charting tools, real-time market data, and simplified portfolio
            management. Whether you are a beginner or an experienced trader, our
            ecosystem is designed to support your investment journey.
          </p>

          <p>
            Zerodha Broking Ltd. Registered Office: #153/154, 4th Cross, Dollars
            Colony, Opp. Clarence Public School, J.P. Nagar 4th Phase, Bengaluru
            – 560078, Karnataka, India. Email: support@zerodha.com | Phone: +91
            80 4718 1888
          </p>
          <p>
            Investments in securities market are subject to market risks. Please
            read all related documents carefully before investing. This website
            is created for educational and demo purposes only and is not the
            official Zerodha platform.
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        <a href="">NSE</a>
        <a href="">BSE</a>
        <a href="">MCX</a>
        <a href="">Terms & conditions</a>
        <a href="">Privacy and policies</a>
        <a href="">Disclouser</a>
      </div>
    </footer>
  );
}

export default Footer;
