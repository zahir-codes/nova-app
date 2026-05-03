import React, { useEffect } from "react";
import "aos/dist/aos.css"
import AOS from "aos"

const Slider = () => {
  useEffect(()=>{
    AOS.init();
  },[]);
  return (
    <div>
      <div className="row" style={{background:"#b3d1fa"}}>
        <div className="col-sm-11 mx-auto">
          <div className="row">
            <div className="col-sm-6"  data-aos="fade-up" data-aos-duration="1500">
              <span className="heading d-block">
                You're Using Free <br />
                Lite Version
              </span>
              <p style={{color:"#99989f"}}>Please purchase full version of the template to get all sections <br />
              and permission to use with commercial projects.
              </p>
              <button className="button my-2">Get Started</button>
            </div>
            <div className="col-sm-6" data-aos="fade-up" data-aos-duration="1500">
              <img src="/i1.svg" className="img-fluid py-5" alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Slider;
