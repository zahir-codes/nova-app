import React from 'react'
import { FaFacebookF } from "react-icons/fa6";
import {Link} from "react-router-dom"
import { FaLinkedin } from "react-icons/fa";
import { BsInstagram } from "react-icons/bs";
import { GrTwitter } from "react-icons/gr";
import { AiOutlineApple } from "react-icons/ai";
import { IoLogoGooglePlaystore } from "react-icons/io5";

const Footer = () => {
  return (
    <>
      <div className="row justify-content-center" style={{background:"#f3f3f3"}}>
        <div className="col-12 col-sm-11 mb-5 mt-5 mx-auto footer" style={{marginTop:"300px"}}>
          <div className="row justify-content-center">
            <div className="col-12 col-sm-4 mt-5" data-aos="fade-up" data-aos-duration="1000">
            <img src="/logo.svg" className='img-fluid ' alt="" />
            <p className='py-4 heading3'>Lorem ipsum dolor sit amet, <br />
            consectetur adipiscing elit. Facilisis <br />
            nulla placerat amet amet congue.
            </p>
            <span className='icon2 d-block'><Link className='text-light' to={"https://www.facebook.com"}><FaFacebookF /></Link></span>
            <span className='icon2 ms-2 d-block'><Link className='text-light' to={"https://www.twitter.com"}><GrTwitter /></Link></span>
            <span className='icon2 ms-2 d-block'><Link className='text-light' to={"https://www.instagram.com"}><BsInstagram /></Link></span>
            <span className='icon2 ms-2 d-block'><Link className='text-light ' to={"https://www.linkdin.com"}><FaLinkedin /></Link></span>
          </div>
          <div className="col-12 col-sm-2 mt-5" data-aos="fade-up" data-aos-duration="1100">
            <span className='fs-5 fw-bold mt-5'>Quick Link</span><br /><br />
            <Link className=' link d-block'>Home</Link><br />
            <Link className='link d-block'>About</Link><br />
            <Link className='link d-block'>Service</Link><br />
            <Link className='link d-block'>Testimonial</Link><br />
            <Link className='link d-block'>Contact</Link>
          </div>
          <div className="col-12 col-sm-2 mt-5"data-aos="fade-up" data-aos-duration="1200">
            <span className='fs-5 fw-bold mt-5'>Services</span><br /><br />
            <Link className=' link d-block'>Web Design</Link><br />
            <Link className='link d-block'>Web Development</Link><br />
            <Link className='link d-block'>SEO Optimization</Link><br />
            <Link className='link d-block'>Blog Writing</Link><br />
          </div>
          <div className="col-12 col-sm-4 mt-5" data-aos="fade-up" data-aos-duration="1400">
            <span className='fs-5 fw-bold' style={{color:"#323450"}}>Download App</span><br />
            <div className="row justify-content-center">
              <div className="col-12 col-sm-12 shadow">
                <div className="row justify-content-center">
                  <div className="col-sm-3">
                <Link className=' link d-block mt-1'><AiOutlineApple className='app'/></Link><br />
              </div>
              <div className="col-12 col-sm-8 d-block gx-0 mt-1 pt-3 ps-3">Download on the<p className='fs-5 fw-bold'>App Store</p></div> 
                </div>
              </div>
            </div>
            <div className="row justify-content-center">
              <div className="col-12 col-sm-12 mt-4 shadow">
                <div className="row justify-content-center">
                  <div className="col-sm-3">
                <Link className=' link d-block mt-1'><IoLogoGooglePlaystore className='app'/></Link><br />
              </div>
              <div className="col-sm-8 d-block gx-0 mt-1 pt-3 ps-3">Download on the<p className='fs-5 fw-bold'>Play Store</p></div> 
                </div>
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Footer
