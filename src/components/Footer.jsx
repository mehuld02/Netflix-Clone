import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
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
  );
};

export default Footer;
