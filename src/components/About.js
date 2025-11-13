// src/components/About.js
import React from "react";

function About() {
  const showEnthusiasm = () => {
    document.getElementById("aboutMessage").innerText =
      "Hello from React! I love this page!";
    document.getElementById("aboutHeading").style.backgroundColor = "lightblue";
  };

  return (
    <div className="container d-flex justify-content-center align-items-center mt-5">
      <div className="card p-5 shadow-lg text-center rounded-4 border-0">
        <h2 id="aboutHeading" className="mb-3">ℹ️ This is the About Page</h2>
        <p id="aboutMessage" className="lead text-muted mb-4">
          Click the button to see my enthusiasm!
        </p>
        <button className="btn btn-lg btn-success" onClick={showEnthusiasm}>
          Show Enthusiasm 💚
        </button>
      </div>
    </div>
  );
}

export default About;
