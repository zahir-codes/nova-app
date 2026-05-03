import React from 'react'
import { CiCircleCheck } from "react-icons/ci";

const About = () => {
  return (
    <div>
      <div className="row justify-content-center">
              <div className="col-12 col-sm-10 mx-auto my-5">
                <div className="row">
                  <div className="col-sm-6 my-5" data-aos="fade-up" data-aos-duration="1500">
                    <h1 style={{fontFamily:"serif"}}>The future of designing <br />  
                      starts here</h1>
                    <p style={{fontFamily: "Fira Sans, sans-serif", paddingBottom:"20px", color:"#735e78"}}>Stop wasting time and money designing and managing a <br />
                    website that doesn’t get results. Happiness guaranteed,
                    </p>
                    <span className="ic"><CiCircleCheck className="fs-5"/> Stop wasting time and money designing and managing</span><br />
                    <span className="ic"><CiCircleCheck className="fs-5"/> Stop wasting time and money designing and managing</span><br />
                    <span className="ic"><CiCircleCheck className="fs-5"/> Stop wasting time and money designing and managing</span><br />
                    <button className="btn btn-primary px-4 fs-5 fw-bold mt-5 py-3">Learn More</button>
                  </div>
                  <div className="col-sm-6" data-aos="fade-up" data-aos-duration="1500">
                    <img src="/i2.svg" className="img-fluid" alt="" />
                  </div>
                </div>
              </div>
            </div>
    </div>
  )
}

export default About
