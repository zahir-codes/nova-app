import React from "react";
import { FaLaptopCode } from "react-icons/fa";
import { IoColorPaletteOutline } from "react-icons/io5";
import { GiProgression } from "react-icons/gi";
import { FaLock } from "react-icons/fa";
import { CiCircleCheck } from "react-icons/ci";

const Feature = () => {
  return (
    <>
      <div className="row justify-content-center">
        <div className="col-12 col-sm-10 my-5 mx-auto">
          <div className="row justify-content-center">
            <div
              className="col-12 col-sm-6 mx-auto mt-5"
              data-aos="fade-up"
              data-aos-duration="1500"
            >
              <span className="heading2 text-center d-block">
                Specializing In
              </span>
              <p className="text-center pt-2 heading3">
                Stop wasting time and money designing and managing a <br />
                website that doesn’t get results. Happiness guaranteed!
              </p>
            </div>
          </div>
          <div className="row justify-content-center">
            <div className="col-12 col-sm-11 mx-auto">
              <div className="row justify-content-center">
                <div
                  className="col-12 col-sm-4 mt-5 my-3"
                  data-aos="fade-up"
                  data-aos-duration="1500"
                >
                  <div className="card shadow-lg py-4 rounded-4">
                    <span className="text-center">
                      <FaLaptopCode className="card3 text-primary mt-3" />
                    </span>
                    <div className="card-body">
                      <h3 className="card-title py-2 text-center">
                        Graphics Design
                      </h3>
                      <p className="card-text para text-center">
                        Short description for the ones who look <br />
                        for something new.
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  className="col-12 col-sm-4 mt-5 my-3"
                  data-aos="fade-up"
                  data-aos-duration="1500"
                >
                  <div className="card shadow-lg py-4 rounded-4">
                    <span className="text-center">
                      <IoColorPaletteOutline className="card3 text-primary mt-3" />
                    </span>
                    <div className="card-body">
                      <h3 className="card-title py-2 text-center">
                        Print Design
                      </h3>
                      <p className="card-text para text-center">
                        Short description for the ones who look <br />
                        for something new.
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  className="col-12 col-sm-4 mt-5 my-3"
                  data-aos="fade-up"
                  data-aos-duration="1500"
                >
                  <div className="card shadow-lg py-4 rounded-4">
                    <span className="text-center">
                      <GiProgression className="card3  text-primary mt-3" />
                    </span>
                    <div className="card-body">
                      <h3 className="card-title py-2 text-center">
                        Business Analysis
                      </h3>
                      <p className="card-text para text-center">
                        Short description for the ones who look <br />
                        for something new.
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  className="col-12 col-sm-4 mt-5 my-3"
                  data-aos="fade-up"
                  data-aos-duration="1500"
                >
                  <div className="card shadow-lg py-4 rounded-4">
                    <span className="text-center">
                      <FaLock className="card3  text-primary mt-3" />
                    </span>
                    <div className="card-body">
                      <h3 className="card-title py-2 text-center">
                        Best Security
                      </h3>
                      <p className="card-text para text-center">
                        Short description for the ones who look <br />
                        for something new.
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  className="col-12 col-sm-4 mt-5 my-3"
                  data-aos="fade-up"
                  data-aos-duration="1500"
                >
                  <div className="card shadow-lg py-4 rounded-4">
                    <span className="text-center">
                      <GiProgression className="card3  text-primary mt-3" />
                    </span>
                    <div className="card-body">
                      <h3 className="card-title py-2 text-center">
                        Market Analysis
                      </h3>
                      <p className="card-text para text-center">
                        Short description for the ones who look <br />
                        for something new.
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  className="col-12 col-sm-4 mt-5 my-3"
                  data-aos="fade-up"
                  data-aos-duration="1500"
                >
                  <div className="card shadow-lg py-4 rounded-4">
                    <span className="text-center">
                      <FaLaptopCode className="card3  text-primary mt-3" />
                    </span>
                    <div className="card-body">
                      <h3 className="card-title py-2 text-center">
                        Web Design
                      </h3>
                      <p className="card-text para text-center">
                        Short description for the ones who look <br />
                        for something new.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Feature;
