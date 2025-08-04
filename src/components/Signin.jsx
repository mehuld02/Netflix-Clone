import React, { useState } from 'react';
import './SignIn.css'; 
import './Footer.css'

const SignIn = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignIn = (e) => {
    e.preventDefault();
    console.log('Email:', email, 'Password:', password);
  };

  return (
    <>
    <div className="signin-hero">
      <div className="signin-overlay"></div>
      <header className="signin-header">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/7/7a/Logonetflix.png"
          alt="Netflix Logo"
          className="signin-logo"
        />
      </header>

      <div className="signin-form-container">
        <form className="signin-form" onSubmit={handleSignIn}>
          <h2>Sign In</h2>
          <input className='email-form-input'
            type="text"
            placeholder="Email or mobile number"
            required
            onChange={(e) => setEmail(e.target.value)}
          />
          <input className='email-form-input'
            type="password"
            placeholder="Password"
            required
            onChange={(e) => setPassword(e.target.value)}
          />
          <div className='sign-in-btn'>
          <button type="submit">Sign In</button></div>
          <div className="divider">OR</div>
          <div className='use-in-btn'>
          <button type="button" className="alt-btn" >
            Use a Sign-in Code
          </button></div>
          <a href="#" className="forgot-link">
            Forgot Password?
          </a>
          <div className='remember'>
            <input type='checkbox' id=''/><span>Remember me</span>
          </div>
          <div className='signspan'>
            <span>New to Netflix?<a href=''>Sign up now.</a></span>
            </div>
            <div className='signp'>
            <p >This page is protected by Google reCAPTCHA to <br></br>ensure you're not a bot.</p>
          </div>
          <div className='signa'>
          <a href=''>Learn more</a>
          </div>
          </form>
      </div>
    </div>


    <div className="footer ">
      <p className="footer-call">Questions? Call <a href="#">000-800-919-1743</a></p>

      <div className="footer-links">
        <div>
          <a href="#">FAQ</a>
          <a href="#">Investor Relations</a>
          <a href="#">Privacy</a>
          <a href="#">Speed Test</a>
        </div>

        <div>
          <a href="#">Help Centre</a>
          <a href="#">Jobs</a>
          <a href="#">Cookie Preferences</a>
          <a href="#">Legal Notices</a>
        </div>

        <div>
          <a href="#">Account</a>
          <a href="#">Ways to Watch</a>
          <a href="#">Corporate Information</a>
          <a href="#">Only on Netflix</a>
        </div>

        <div>
          <a href="#">Media Centre</a>
          <a href="#">Terms of Use</a>
          <a href="#">Contact Us</a>
        </div>
      </div>

      <div className="footer-language">
        <select>
          <option>English</option>
          <option>हिन्दी</option>
        </select>
      </div>

      <div className="footer-country">Netflix India</div>

      <div className="footer-note">
        This page is protected by Google reCAPTCHA to ensure you're not a bot.
        <a href="#"> Learn more.</a>
      </div>
    </div>
    </>
  );
};

export default SignIn;
