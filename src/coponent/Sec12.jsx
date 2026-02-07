import "./Sec12.css";
import { RiAppleFill } from "react-icons/ri";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import img11 from '../assets/img11.png'





export default function Sec12() {
  return (
    <div className="container">
      <header className="header">
        <div className="line">
            <img src={img11} alt="" />
        <div className="btns">
                    <button className="btn1"><RiAppleFill />Sign up with iOS</button>
                  <button className="btn2"><FcGoogle />Join Android waitlist</button>
                  </div>

      <div className="socials">
        <span><FaFacebook /></span>
        <span><FaInstagram /></span>
        <span><FaTwitter /></span>
        <span><FaLinkedin /></span>
      </div>
        </div>

        <nav className="menu">
          <div className="menu1">
            <h3>Careers</h3>
          <h3>
            API <small className="new">New</small>
          </h3>
          </div>
          <div className="menu2">
            <h3>Blog</h3>
          <h3>Community</h3>
          <h3>Contact us</h3>
          </div>
        </nav>
      </header>

      
        
    </div>
  );
}
