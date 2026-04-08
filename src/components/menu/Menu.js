"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import "./menu.css";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const menuLinks = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/music", label: "Music" },
  { path: "/service", label: "Service" },
  { path: "/portfolio", label: "Portfolio" },
  { path: "/visualContent", label: "Visual Content" },
  { path: "/contact", label: "Contact" },
];

const Menu = () => {
  const container = useRef(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const tl = useRef(null);

  useGSAP(
    () => {
      gsap.set(".menu-link-item-holder", { y: 75 });

      tl.current = gsap
        .timeline({ paused: true })
        .to(".menu-overlay", {
          duration: 1.25,
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          ease: "power4.inOut",
        })
        .to(".menu-link-item-holder", {
          y: 0,
          duration: 1,
          stagger: 0.1,
          ease: "power4.inOut",
          delay: -0.75,
        });
    },
    { scope: container },
  );

  useEffect(() => {
    if (isMenuOpen) {
      tl.current.play();
    } else {
      tl.current.reverse();
    }
  }, [isMenuOpen]);

  return (
    <div className="menu-container" ref={container}>
      {/* TOP BAR */}
      <div className="menu-bar">
        <div className="menu-logo">
          <Link href="/">Raihanzz</Link>
        </div>
        <div className="menu-open" onClick={toggleMenu}>
          <p>Menu</p>
        </div>
      </div>

      {/* OVERLAY */}
      <div className="menu-overlay">
        {/* HEADER */}
        <div className="menu-overlay-bar">
          <div className="menu-logo">
            <Link href="/">Raihanzz</Link>
          </div>
          <div className="menu-close" onClick={toggleMenu}>
            <p>Close</p>
          </div>
        </div>

        {/* CLOSE ICON */}
        <div className="menu-close-icon">
          <p>&#x2715;</p>
        </div>

        {/* CONTENT */}
        <div className="menu-copy">
          <div className="menu-links">
            {menuLinks.map((link, index) => (
              <div className="menu-link-item" key={index}>
                <div className="menu-link-item-holder" onClick={toggleMenu}>
                  <Link href={link.path}>{link.label}</Link>
                </div>
              </div>
            ))}
          </div>

          <div className="menu-info">
            <div className="menu-info-col">
              <a href="#">Youtube ↗</a>
              <a href="#">Instagram ↗</a>
              <a href="#">Tiktok ↗</a>
              <a href="#">Spotify ↗</a>
              <a href="#">Soundcloud ↗</a>
            </div>
            <div className="menu-info-col">
              <p>its'meraaihanzz@gmail.com</p>
              <p>+62 85967182730</p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="menu-preview">
          <p>View Showreel</p>
        </div>
      </div>
    </div>
  );
};

export default Menu;
