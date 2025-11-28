import React from "react";
import "../mycss/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-content">
        <div className="footer-info">
          <h3>EduLearn</h3>
          <p>Learn smart, grow fast. Upgrade your skills with expert-led courses.</p>
        </div>

        <div className="footer-map">
          <iframe
            title="Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609716358!2d72.74109999820715!3d19.082197838991266!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6303ba939ef%3A0x9bd1bbf72edbba7b!2sMumbai!5e0!3m2!1sen!2sin!4v1700000000000"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>

      <p className="footer-bottom">© 2025 EduLearn | All Rights Reserved</p>
    </footer>
  );
};

export default Footer;
