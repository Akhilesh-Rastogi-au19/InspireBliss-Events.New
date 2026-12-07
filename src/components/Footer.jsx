import { useRef } from "react";
import {
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

import contact from "../data/contact";
import { gsap, useGSAP, runWithMotion } from "../lib/gsap";

const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  const footerRef = useRef(null);

  useGSAP(
    () => {
      runWithMotion(() => {
        gsap.from(".footer-container > *", {
          y: 28,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".footer-container",
            start: "top 88%",
            once: true,
          },
        });

        gsap.from(".footer-bottom", {
          y: 16,
          opacity: 0,
          duration: 0.55,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".footer-bottom",
            start: "top 95%",
            once: true,
          },
        });
      });
    },
    { scope: footerRef }
  );

  return (
    <footer ref={footerRef} className="main-footer">

      <div className="footer-container">

        {/* Company Information */}

        <div className="footer-brand">

          <h2>
            Inspire<span>Bliss</span>
          </h2>

          <p className="footer-brand-label">
            EVENTS & EXPERIENCES
          </p>

          <p className="footer-description">
            Creating memorable experiences through
            creativity, innovation and seamless
            event execution.
          </p>

          <div className="footer-socials">

            {contact.instagram && (
              <a
                href={contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
            )}

            {contact.facebook && (
              <a
                href={contact.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>
            )}

            {contact.whatsapp && (
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
            )}

            {contact.email && (
              <a
                href={`mailto:${contact.email}`}
                aria-label="Email"
              >
                <FaEnvelope />
              </a>
            )}

          </div>

        </div>

        {/* Quick Links */}

        <div className="footer-column">

          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#services">Our Services</a>
          <a href="#gallery">Event Gallery</a>
          <a href="#contact">Contact Us</a>

        </div>

        {/* Services */}

        <div className="footer-column">

          <h3>Our Services</h3>

          <a href="#services">Corporate Events</a>
          <a href="#services">Sports Events</a>
          <a href="#services">Live Events</a>
          <a href="#services">Conferences</a>

        </div>

        {/* Contact Information */}

        <div className="footer-column">

          <h3>Get In Touch</h3>

          <p>{contact.phone}</p>

          <p>
            {contact.email || "Email coming soon"}
          </p>

          <p>{contact.address}</p>

        </div>

      </div>

      {/* Copyright */}

      <div className="footer-bottom">

        <p>
          © {CURRENT_YEAR} InspireBliss Events.
          All Rights Reserved.
        </p>

        <button
          className="back-to-top"
          aria-label="Back to top"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
        >
          <FaArrowUp />
        </button>

      </div>

      {/* Floating WhatsApp Button */}

      {contact.whatsapp && (
        <a
          className="floating-whatsapp"
          href={`https://wa.me/${contact.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
        >
          <FaWhatsapp />
        </a>
      )}

    </footer>
  );
}

export default Footer;