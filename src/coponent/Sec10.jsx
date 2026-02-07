import React from 'react'
import { CiSquarePlus } from "react-icons/ci";
import './Sec10.css'

function Sec10() {
  return (
    <section className='sec10'>
        <h1>Questions we think you’d like <br /> answered</h1>
        <div className="q_w">
            <div className="q1">
                <h3>What is Incredible?</h3>
                <h1><CiSquarePlus /></h1>
            </div>
            <div className="q1">
                <h3>How does it work</h3>
                <h1><CiSquarePlus /></h1>
            </div>
            <div className="q1">
                <h3>Is my credit score affected?</h3>
                <h1><CiSquarePlus /></h1>
            </div>
            <div className="q1">
                <h3>Is it secure?</h3>
                <h1><CiSquarePlus /></h1>
            </div>
            <div className="q1">
                <h3>What is Open Banking?</h3>
                <h1><CiSquarePlus /></h1>
            </div>
        </div>
    </section>
  )
}

export default Sec10