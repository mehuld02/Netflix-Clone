import React from "react";
import "./Main.css";
import { useNavigate } from "react-router-dom";

const Main = () => {
    const navigate = useNavigate();
  return (
    <>
      <div className="hero ">
        <div className="overlay"></div>
        <header className="header">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/7/7a/Logonetflix.png"
            alt="Netflix Logo"
            className="logo"
          />
          <div className="buttons">
            <select className="language-select">
              <option value="en">English</option>
              <option value="hi">हिन्दी</option>
            </select>
            <button className="sign-in" onClick={() => navigate('/signin')}>Sign In</button>
          </div>
        </header>

        <div className="content">
          <h1>
            Unlimited movies, TV<br></br> shows and more
          </h1>
          <h2>Starts at ₹149. Cancel at any time.</h2>
          <p>
            Ready to watch? Enter your email to create or restart your
            membership.
          </p>
          <form className="email-form">
            <input type="email" placeholder="Email address" required />
            <button type="submit">Get Started &gt;</button>
          </form>
        </div>
      </div>

    </>
  );
};

export default Main;
