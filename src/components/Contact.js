// src/components/Contact.js
import React from "react";

function Contact() {
  const showEnthusiasm = () => {
    document.getElementById("contactMessage").innerText =
      "Hello from React! I love this page!";
    document.getElementById("contactHeading").style.backgroundColor = "lightblue";
  };

  return (
    <div className="container d-flex justify-content-center align-items-center mt-5">
      <div className="card p-5 shadow-lg text-center rounded-4 border-0">
        <h2 id="contactHeading" className="mb-3">📞 This is the Contact Page</h2>
        <p id="contactMessage" className="lead text-muted mb-4">
          Click the button to see my enthusiasm!
        </p>
        <button className="btn btn-lg btn-danger" onClick={showEnthusiasm}>
          Show Enthusiasm ❤️
        </button>
      </div>
    </div>
  );
}

export default Contact;
