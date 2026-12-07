import { useRef } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
} from "react-icons/fa";
import { gsap, useGSAP, runWithMotion } from "../lib/gsap";

function TopBar() {
  const topBarRef = useRef(null);

  useGSAP(
    () => {
      runWithMotion(() => {
        gsap.from(".topbar-contact span, .topbar-social svg", {
          y: -10,
          opacity: 0,
          duration: 0.45,
          stagger: 0.05,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });
      });
    },
    { scope: topBarRef }
  );

  return (
    <div ref={topBarRef} className="topbar">
      <div className="topbar-container">

        <div className="topbar-contact">
          <span>
            <FaPhoneAlt /> +91 XXXXXXXXXX
          </span>

          <span>
            <FaEnvelope /> info@example.com
          </span>
        </div>

        <div className="topbar-social">
          <FaInstagram />
          <FaFacebookF />
          <FaLinkedinIn />
        </div>

      </div>
    </div>
  );
}

export default TopBar;