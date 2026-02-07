import React from 'react'
import { RiAppleFill } from "react-icons/ri";
import { FcGoogle } from "react-icons/fc";
import './Sec11.css'

function Sec11() {
  return (
    <section className='sec11'>
        <h1>Ready to <br /><span>take control</span> <br /> of your <br /> borrowing?</h1>
        <p>Start your journey towards financial freedom</p>
        <div className="btns2">
            <button className="btn1"><RiAppleFill />Sign up with iOS</button>
            <button className="btn2"><FcGoogle />Join Android waitlist</button>
        </div>
    </section>
  )
}

export default Sec11