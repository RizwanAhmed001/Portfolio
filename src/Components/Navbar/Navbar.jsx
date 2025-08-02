import { useRef, useState } from 'react';
import './Navbar.css'
import AnchorLink from "react-anchor-link-smooth-scroll"
import { RxHamburgerMenu } from "react-icons/rx";
import { ImCross } from "react-icons/im";

function Navbar(){
  const [menu, setMenu] = useState("home")
  const menuRef = useRef();

  const openMenu = () => {
    menuRef.current.style.right = "0"
  }
  const closeMenu = () => {
    menuRef.current.style.right = "-350px"
  }

  return(
    <div className="navbar">
      <h2>Rizwan</h2>
      <RxHamburgerMenu onClick={openMenu} className='nav-mob-open' />
      <ul ref={menuRef} className='nav-menu'>
        <ImCross onClick={closeMenu} className='nav-mob-close' />
        <li><AnchorLink className="anchor-link" href="#home"><p onClick={() => setMenu("home")}>Home</p></AnchorLink></li>
        <li><AnchorLink className="anchor-link" offset={50} href="#about"><p onClick={() => setMenu("about")}>About Me</p></AnchorLink></li>
        <li><AnchorLink className="anchor-link" offset={50} href="#services"><p onClick={() => setMenu("services")}>Services </p></AnchorLink></li>
        <li><AnchorLink className="anchor-link" offset={50} href="#work"><p onClick={() => setMenu("work")}>Portfolio</p></AnchorLink></li>
        <li><AnchorLink className="anchor-link" offset={50} href="#contact"><p onClick={() => setMenu("contact")}>Contact</p></AnchorLink></li>
      </ul>
      <div className="nav-connect"><AnchorLink className="anchor-link" offset={50} href="#contact">Connect With Me</AnchorLink></div>
    </div>
  )
}
export default Navbar;