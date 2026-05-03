import React from "react";
import { AiOutlineUser } from "react-icons/ai";
import { FaEnvelope } from "react-icons/fa";
import { MdOutlinePhone } from "react-icons/md";
import { LuLetterText } from "react-icons/lu";
import { FaPhoneAlt } from "react-icons/fa";
import { GrLocation } from "react-icons/gr";
import { RiSendPlaneFill } from "react-icons/ri";

const Contact = () => {
  return (
    <>
      <div className="row justify-content-center">
        <div className="col-12 col-sm-10 mx-auto my-5" data-aos-duration="1000">
          <div className="row justify-content-center">
            <div className="col-sm-6 mx-auto mt-5" data-aos-duration="1000">
              <h2 className=" text-center" style={{ color: "#323450;" }}>
                Get in touch
              </h2>
              <span className="text-center pt-2 d-block heading3">
                Stop wasting time and money designing and managing a
              </span>
              <span className="text-center d-block heading3">
                website that doesn’t get results. Happiness guaranteed!
              </span>
            </div>
          </div>
          <div className="row justify-content-center">
            <div className="col-12 col-sm-6 mt-5" data-aos-duration="1000">
              <div className="input-group">
                <AiOutlineUser
                  className=" input-group-text"
                  style={{ fontSize: "50px" }}
                />
                <input
                  type="text"
                  placeholder="Name"
                  className="form-control shadow-none"
                />
              </div>
              <div className="input-group mt-3">
                <FaEnvelope
                  className=" input-group-text"
                  style={{ fontSize: "50px" }}
                />
                <input
                  type="email"
                  placeholder="email"
                  className="form-control shadow-none"
                />
              </div>
              <div className="input-group mt-3">
                <MdOutlinePhone
                  className=" input-group-text"
                  style={{ fontSize: "50px" }}
                />
                <input
                  type="number"
                  placeholder="Number"
                  className="form-control shadow-none"
                />
              </div>
              <div className="input-group mt-3">
                <LuLetterText
                  className=" input-group-text"
                  style={{ fontSize: "50px" }}
                />
                <input
                  type="text"
                  placeholder="Ai Subject"
                  className="form-control shadow-none"
                />
              </div>
              <div className=" mt-3">
                <textarea
                  placeholder="Message"
                  className="form-control p-4 shadow-none"
                ></textarea>
              </div>
              <button className="btn btn-primary fs-5 fw-bold px-4 py-3 mt-4"><RiSendPlaneFill className="fs-2 me-2" /> Submit</button>
            </div>
            <div className="col-12 col-sm-6">
              <div className="row justify-content-center">
                <div className="col-12 col-sm-12 ms-1 rounded mt-5 shadow" data-aos-duration="1000">
                  <div className="row">
                    <div className="col-sm-2 rounded-left">
                      <FaPhoneAlt className="fs-1 text-center text-primary m-4  ms-3 rounded-circle" />
                    </div>
                    <div className="col-sm-10 rounded ">
                      <span className="pt-2 heading3 d-block pt-3 d-block">
                        000 +1(123)-456 -7890 <br />
                        34800349-
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="row justify-content-center">
                <div className="col-12 col-sm-12 ms-1 rounded mt-5 shadow" data-aos-duration="1000">
                  <div className="row">
                    <div className="col-sm-2 rounded-left">
                      <FaEnvelope className="fs-1 text-center text-primary m-4  ms-3" />
                    </div>
                    <div className="col-sm-10 rounded ">
                      <span className="pt-2 heading3 d-block pt-3 d-block">
                        000 +1(123)-456 -7890 <br />
                        34800349-
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="row justify-content-center">
                <div className="col-12 col-sm-12 ms-1 rounded mt-5 shadow" data-aos-duration="1000">
                  <div className="row">
                    <div className="col-sm-2 rounded-left">
                      <GrLocation className="fs-1 text-center text-primary m-4  ms-3 rounded-circle" />
                    </div>
                    <div className="col-sm-10 rounded ">
                      <span className="pt-2 heading3 d-block pt-3 d-block">
                        000 +1(123)-456 -7890 <br />
                        34800349-
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-sm-11 mb-5 mt-5  mx-auto" data-aos="fade-up" data-aos-duration="1000">
          <img src="/logo2.svg" className="img-fluid" alt="" />
        </div>
      </div><br /><br />
    </>
  );
};

export default Contact;
