import React from 'react'
import "./Main.css";
import tvIcon from "../assets/tv-icon.png";
import downloadIcon from "../assets/download-icon.png";
import everywhereIcon from "../assets/everywhere-icon.png";
import kidsIcon from "../assets/kids-icon.png";

const Card = () => {
  return (
     <div className="container faq-container">
        <h3>More reasons to join</h3>
        <div className="cards">
          <div className="card">
            <h4>Enjoy on your TV</h4>
            <p>
              Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV,
              Blu-ray players and more.
            </p>
            <img src={tvIcon} alt="TV Icon" />
          </div>
          <div className="card">
            <h4>Download your shows to watch offline</h4>
            <p>
              Save your favourites easily and always have something to watch.
            </p>
            <img src={downloadIcon} alt="Download Icon" />
          </div>
          <div className="card">
            <h4>Watch everywhere</h4>
            <p>
              Stream unlimited movies and TV shows on your phone, tablet, laptop
              and TV.
            </p>
            <img src={everywhereIcon} alt="Device Icon" />
          </div>
          <div className="card">
            <h4>Create profiles for kids</h4>
            <p>
              Send kids on adventures with their favourite characters in a space
              made just for them — free with your membership.
            </p>
            <img src={kidsIcon} alt="Kids Icon" />
          </div>
        </div>
      </div>
  )
}

export default Card