import { useRef, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { gsap, ScrollTrigger, useGSAP, runWithMotion } from "../lib/gsap";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);
  const progressRef = useRef(null);

  useGSAP(
    () => {
      runWithMotion(() => {
        gsap.from(".logo, .nav-links a", {
          y: -14,
          opacity: 0,
          duration: 0.55,
          stagger: 0.05,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });

        ScrollTrigger.create({
          start: 40,
          end: "max",
          toggleClass: {
            targets: navRef.current,
            className: "navbar--scrolled",
          },
        });

        if (progressRef.current) {
          gsap.fromTo(
            progressRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: document.documentElement,
                start: "top top",
                end: "bottom bottom",
                scrub: 0.15,
              },
            }
          );
        }
      });
    },
    { scope: navRef }
  );

  useGSAP(
    () => {
      if (!menuOpen || !window.matchMedia("(max-width: 900px)").matches) {
        return;
      }

      runWithMotion(() => {
        gsap.fromTo(
          ".nav-links.active a",
          { y: -10, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.3,
            stagger: 0.04,
            ease: "power2.out",
            clearProps: "transform,opacity",
          }
        );
      });
    },
    { scope: navRef, dependencies: [menuOpen], revertOnUpdate: true }
  );

  return (
    <header ref={navRef} className="navbar">
      <div className="navbar-container">

        <a href="#home" className="logo">
          INSPIREBLISS 
          <span>MANAGEMENT COMPANY</span>
        </a>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>

          <a href="#home" onClick={() => setMenuOpen(false)}>
            Home
          </a>

          <a href="#about" onClick={() => setMenuOpen(false)}>
            About
          </a>

          <a href="#services" onClick={() => setMenuOpen(false)}>
            Services
          </a>

          <a href="#gallery" onClick={() => setMenuOpen(false)}>
            Gallery
          </a>

          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>

          <a href="#contact" className="contact-btn"
             onClick={() => setMenuOpen(false)}>
            Get In Touch
          </a>

        </nav>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      <div className="scroll-progress-track" aria-hidden="true">
        <div ref={progressRef} className="scroll-progress-bar" />
      </div>
    </header>
  );
}

export default Navbar;