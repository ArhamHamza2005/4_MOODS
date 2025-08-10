import React from "react";
import "./footer.css";

const Footer = ({footerColor}) => {
  return (
    <footer
    className="footer"
    style={{
      backgroundColor: footerColor || "#1f2937", // Default color
    }}
  >
      <div className="footer-container">
        <div className="footer-grid">
          {/* Section 1: About */}
          <div>
            <h3 className="footer-title">About Us</h3>
            <p className="footer-text">
              We are dedicated to providing top-notch services and solutions to
              our customers. Our focus is on quality and innovation.
            </p>
          </div>

          {/* Section 2: Quick Links */}
        

          {/* Section 3: Contact */}
          <div>
            <h3 className="footer-title">Contact Us</h3>
            <p className="footer-text">
              Email:{" "}
              <a  className="hover:underline">
                arhamhamza@05@gmail.com
              </a>
            </p>
            {/* <p className="footer-text">Phone: +123 456 7890</p> */}
            <p className="footer-text">Location: Karachi, Pakistan</p>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} arhamhamza. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
