import "./Hero.css";
import AnchorLink from "react-anchor-link-smooth-scroll"
import profile_img from "../../assets/profile_image.png";

function Hero() {
  return (
    <div id="home" className="hero">
      <img src={profile_img} alt="ProfileImage" />
      <h1><span>I'm Rizwan Ahmed,</span> Full Stack Web Developer</h1>
      <p>
        Hi, I'm Rizwan Ahmed — a passionate Full-Stack Web Developer skilled in
        building modern, responsive, and scalable web applications. I specialize
        in the MERN stack (MongoDB, Express.js, React, Node.js) and enjoy
        turning complex problems into clean, user-friendly solutions. With
        hands-on experience in building projects like e-commerce apps, YouTube
        clones, and RESTful APIs.
      </p>
      <div className="hero-action">
        <div className="hero-connect"><AnchorLink className="anchor-link" offset={50} href="#contact">Connect With Me</AnchorLink></div>
        <div className="hero-resume">My Resume</div>
      </div>
    </div>
  );
}
export default Hero;
