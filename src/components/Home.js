// src/components/Home.js
import React from "react";

function Home() {
  const showEnthusiasm = () => {
    document.getElementById("homeMessage").innerText =
      "Hello from React! I love this page!";
    document.getElementById("homeHeading").style.backgroundColor = "lightblue";
  };

  return (
    <div className="container d-flex justify-content-center align-items-center mt-5">
      <div className="card p-5 shadow-lg text-center rounded-4 border-0">
        <h2 id="homeHeading" className="mb-3">🏠 This is the Home Page</h2>
        <p id="homeMessage" className="lead text-muted mb-4">
          Click the button to see my enthusiasm!
        </p>
        <button className="btn btn-lg btn-primary" onClick={showEnthusiasm}>
          Show Enthusiasm 💙
        </button>
      </div>
    </div>
  );
}

export default Home;
