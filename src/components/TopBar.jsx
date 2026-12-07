import {
  FaPhoneAlt,
  FaEnvelope,
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
} from "react-icons/fa";

function TopBar() {
  return (
    <div className="topbar">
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