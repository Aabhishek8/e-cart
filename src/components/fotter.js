
import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebookF, faTwitter, faInstagram, faLinkedin } from '@fortawesome/free-brands-svg-icons';

const Footer = () => {
  return (
    <footer style={footerStyle}>
      <div style={containerStyle}>
        <div style={brandStyle}>
          <h2>MERN E - Commerce</h2>
          <p>Empowering your business with innovative solutions.</p>
        </div>
        <div style={linksStyle}>
          <h4>Quick Links</h4>
          <ul style={listStyle}>
            <li><a href="/terms">Terms of Service</a></li>
            <li><a href="/privacy">Privacy Policy</a></li>
            <li><a href="/contact">Contact Us</a></li>
            <li><a href="/about">About Us</a></li>
          </ul>
        </div>
        <div style={socialStyle}>
          <h4>Follow Us</h4>
          <div style={socialContainerStyle}>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={iconStyle}>
              <FontAwesomeIcon icon={faFacebookF} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={iconStyle}>
              <FontAwesomeIcon icon={faTwitter} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={iconStyle}>
              <FontAwesomeIcon icon={faInstagram} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={iconStyle}>
              <FontAwesomeIcon icon={faLinkedin} />
            </a>
          </div>
        </div>
      </div>
      <div style={copyrightStyle}>
        <p>© 2024 MERN E - Commerce. All Rights Reserved.</p>
      </div>
    </footer>
  );
};


const footerStyle = {
  padding: "40px 20px",
  backgroundColor: "#282c34",
  color: "#fff",
  textAlign: "center",
};

const containerStyle = {
  display: "flex",
  justifyContent: "space-around",
  flexWrap: "wrap",
};

const brandStyle = {
  flex: "1 1 300px",
  margin: "10px",
};

const linksStyle = {
  flex: "1 1 300px",
  margin: "10px",
};

const listStyle = {
  listStyleType: "none",
  padding: 0,
};

const socialStyle = {
  flex: "1 1 300px",
  margin: "10px",
};

const socialContainerStyle = {
  display: "flex",
  justifyContent: "center",
};

const iconStyle = {
  margin: "0 10px",
  fontSize: "24px",
  color: "#fff",
  textDecoration: "none",
  transition: "color 0.3s",
};

const copyrightStyle = {
  marginTop: "20px",
};

export default Footer;
