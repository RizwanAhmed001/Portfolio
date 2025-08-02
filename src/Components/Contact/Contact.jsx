import "./Contact.css"
import { useState } from "react";
import { IoIosMail } from "react-icons/io";
import { IoCall } from "react-icons/io5";
import { FaLocationDot } from "react-icons/fa6";

function Contact(){
  const [result, setResult] = useState("");
  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "0280aaa8-9caa-499b-8214-630f3df04695");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      alert("Email sent successfully!")
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
  return(
    <div id="contact" className="contact">
      <div className="contact-title">
        <h1>Get in touch</h1>
      </div>
      <div className="contact-section">
        <div className="contact-left">
          <h1>Let's talk</h1>
          <p>I'm currently available to take new projects, so feel free to send me anything you want me to work on. You can contact anytime.</p>
          <div className="contact-details">
            <div className="contact-detail">
              <IoIosMail />
              <p>rizwanahmedrls96@gmail.com</p>
            </div>
            <div className="contact-detail">
              <IoCall />
              <p>+91 9289635194</p>
            </div>
            <div className="contact-detail">
              <FaLocationDot />
              <p>Faridabad, Haryana, India</p>
            </div>
          </div>
        </div>
        <form onSubmit={onSubmit} className="contact-right">
          <label htmlFor="">Your Name</label>
          <input type="text" placeholder="Enter your name" name="name" />
          <label htmlFor="">Your Email</label>
          <input type="email" placeholder="Enter your email" name="email" />
          <label htmlFor="">Write your message here</label>
          <textarea name="message" rows="8" placeholder="Enter your message"></textarea>
          <button type="submit" className="contact-submit">Submit Now</button>
        </form>
      </div>
    </div>
  )
}
export default Contact;