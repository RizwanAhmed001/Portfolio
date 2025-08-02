import profile_img from "../../assets/profile_img.jpg";
import "./About.css";
function About() {
  return (
    <div id="about" className="about">
      <div className="about-title">
        <h1>About Me</h1>
      </div>
      <div className="about-sections">
        <div className="about-left">
          <img src={profile_img} alt="Image" />
        </div>
        <div className="about-right">
          <div className="about-para">
            <p>
              I'm a passionate Full-Stack Web Developer with hands-on experience
              in building real-world applications using the MERN stack. I enjoy
              turning ideas into responsive, user-friendly web apps and have
              worked on projects like a YouTube Clone, an E-commerce platform,
              and RESTful APIs. I love learning new technologies, solving
              problems, and collaborating with others to build impactful digital
              experiences.
            </p>
          </div>
          <div className="about-skills">
            <div className="about-skill">
              <p>HTML</p>
              <hr style={{width: "70%"}} />
            </div>
            <div className="about-skill">
              <p>CSS</p>
              <hr style={{width: "65%"}} />
            </div>
            <div className="about-skill">
              <p>JavaScript</p>
              <hr style={{width: "70%"}} />
            </div>
            <div className="about-skill">
              <p>React JS</p>
              <hr style={{width: "65%"}} />
            </div>
            <div className="about-skill">
              <p>Node JS</p>
              <hr style={{width: "60%"}} />
            </div>
            <div className="about-skill">
              <p>MongoDB</p>
              <hr style={{width: "65%"}} />
            </div>
          </div>
        </div>
      </div>
      <div className="about-achivements">
        <div className="about-achivement">
          <h1>60+</h1>
          <p>HTML, CSS & JS PROJECTS</p>
        </div>
        <hr />
        <div className="about-achivement">
          <h1>20+</h1>
          <p>MERN PROJECTS COMPLETED</p>
        </div>
        <hr />
        <div className="about-achivement">
          <h1>MERN</h1>
          <p>GOOD KNOWLEDGE</p>
        </div>
      </div>
    </div>
  );
}
export default About;
