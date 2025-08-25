import React, { useRef, useEffect, useState } from "react";
import Svg from "./Svg.jsx";
import { Link } from "react-router-dom";

import '../../../src/index.css'
function Header() {
  const headerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    // Animation d'apparition
    setIsVisible(true);

    // Effet de scroll
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;
      if (scrollTop > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      ref={headerRef} 
      className={`${isVisible ? "visible" : ""} ${isScrolled ? "scrolled" : ""}`}
    >
      <div className="header-container">
        <Link to="/">
          <Svg />
        </Link>
        
        <ul>
          <a href="#">
            <li>Browse cars</li>
          </a>
          <a href="#">
            <li>How it works</li>
          </a>
          <a href="#">
            <li>What is Drover?</li>
          </a>
          <a href="#">
            <li>Blog</li>
          </a>
          <a href="#">
            <li>Log In</li>
          </a>
          <a href="#">
            <li>
              <button className="btn btn-header">Join Today</button>
            </li>
          </a>
        </ul>
        
        <ul className="menu">
          <button className="btn btn-menu">Menu</button>
        </ul>
      </div>
    </header>
  );
}

export default Header;