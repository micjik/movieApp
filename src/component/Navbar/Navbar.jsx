import React from "react";
import "./Navbar.css";
import iconNavHome from "../../assets/icon-nav-home.svg";
import iconNavMovies from "../../assets/icon-nav-movies.svg";
import iconNavTvSeries from "../../assets/icon-nav-tv-series.svg";
import iconNavBookmark from "../../assets/icon-nav-bookmark.svg";
import imageAvatar from "../../assets/image-avatar.png";
import logonicon from "../../assets/logo.svg";
import { useNavigate } from "react-router";

const Navbar = () => {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate('/login')
  }

  return (
    <div className="nav-section">
      <div className="nav-icon">
        <img src={logonicon} alt="logo.svg" onClick={handleNavigate} />

        <div className="home-nav">
          <img src={iconNavHome} alt="icon-nav-home.svg" />
        </div>
        <div className="movies-nav">
          <img src={iconNavMovies} alt="icon-nav-movies.svg" />
        </div>
        <div className="icon-tvseries">
          <img src={iconNavTvSeries} alt="icon-nav-tv-series.svg" />
        </div>
        <div className="icon-bookmark">
          <img src={iconNavBookmark} alt="icon-nav-bookmark.svg" />
        </div>
      </div>
      <div className="icon-avatar">
        <img src={imageAvatar} alt="image-avatar.png" />
      </div>
    </div>
  );
};

export default Navbar;
