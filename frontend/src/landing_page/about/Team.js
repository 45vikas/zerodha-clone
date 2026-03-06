import React from "react";
function Team() {
  return (
    <div className="container">
      <div className="row p-3 mt-3 border-top text-muted">
        <h1 className=" text-center ">Founder’s Message</h1>
      </div>

      <div
        className="row p-5 text-muted "
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-6 p-5 text-center">
          <img className="my-image" src="media/images/vikaspic.jpeg" />
          <h4 className="mt-3">Vikas yadav</h4>
          <h6>Founder , CEO</h6>
          <div className="p-2 ">
            <span className="m-3"> <a href="https://www.linkedin.com/in/vikas45/"><i class="fa fa-linkedin" aria-hidden="true"></i></a> </span>
            <span> <a href="https://github.com/45vikas"><i class="fa fa-github" aria-hidden="true"></i></a> </span>

          </div>
        </div>
        <div className="col-6 p-5 ">

          <p>
            Hello, I’m <strong>Vikas Yadav</strong>, the founder and developer
            of this Zerodha-inspired trading platform project.
          </p>

          <p>
            This project was built to enhance my full-stack development skills
            and understand how real-world trading platforms are structured.
          </p>

          <p>
            The platform is developed using MongoDB , Express.js , React.js
            ,Node.js focusing on clean design and responsive layout.
          </p>

          <p>Through this project, I improved my knowledge in:</p>

          <ul>
            <li>Component-based development</li>
            <li>Responsive web design</li>
            <li>React Router navigation</li>
            <li>Dashboard UI creation</li>
          </ul>

          <p>
            This project reflects my interest in fintech and my goal of becoming
            a professional frontend developer.
          </p>

          <p>— Vikas Yadav</p>
          <p class="role">Full-stack Developer | B.Tech CSE</p>
        </div>
      </div>
    </div>
  );
}

export default Team;
