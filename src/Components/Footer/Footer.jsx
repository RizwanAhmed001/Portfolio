import "./Footer.css";
// import { FaCopyright } from "react-icons/fa";
// import { FaUserAlt } from "react-icons/fa";
import { FaCopyright, FaUserAlt, FaGithub, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <div className="footer">
      <div className="footer-top">
        <div className="footer-top-left">
          <h2>Rizwan</h2>
          <p>
            Full Stack Web Developer who loves turning ideas into real-world
            projects. Let’s connect and build something amazing together!
          </p>
        </div>
        <div className="footer-top-right">
          <div className="footer-email-input">
            <FaUserAlt />
            <input type="email" placeholder="Enter your email" />
          </div>
          <div className="footer-subscribe">Subscribe</div>
        </div>
      </div>
      <div className="footer-social-icons">
        <h2>Let's Connect</h2>
        <div className="github">
          <FaGithub size={20} />
          <a
            href="https://github.com/RizwanAhmed001"
            target="_blank"
            rel="noopener noreferrer"
          >
             GitHub
          </a>
        </div>
        <div className="linkedin">
          <FaLinkedin size={20} />
        <a
          href="https://www.linkedin.com/in/rizwan-ahmed-6bb115344/"
          target="_blank"
          rel="noopener noreferrer"
        >
           LinkedIn
        </a>
        </div>
      </div>
      <hr />
      <div className="footer-bottom">
        <p className="footer-bootom-left">
          <FaCopyright /> Rizwan Ahmed. All right reserved.
        </p>
        <div className="footer-bottom-right">
          <p>Term of Services</p>
          <p>Privacy Policy</p>
          <p>Connect with me</p>
        </div>
      </div>
    </div>
  );
}
export default Footer;
