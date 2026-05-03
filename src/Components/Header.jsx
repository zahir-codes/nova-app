import React from "react";
import { BsCart2 } from "react-icons/bs";
import {Link} from "react-router-dom"
import { RiNotification2Line } from "react-icons/ri";

const Header = () => {
  return (
    <>
      <div className="row justify-content-center" style={{background:"#b3d1fa"}}>
        <div className="col-sm-11 mx-auto">
            <div className="row">
                <div className="col-sm-6 my-4">
                    <img src="/logo.svg" className="img-fluid" alt="" />
                </div>
                <div className="col-sm-6">
                    <nav className="navbar navbar-expand-lg">
  <div className="container-fluid">
    <button
      className="navbar-toggler mt-3"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarNav"
      aria-controls="navbarNav"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav mt-2">
        <li className="nav-item a pt-1">
          <Link className="nav-link active" aria-current="page" to="/">
            Home
          </Link>
        </li>
        <li className="nav-item ps-3 b pt-1">
          <Link className="nav-link" to="/feature">
            Features
          </Link>
        </li>
        <li className="nav-item ps-3 b pt-1">
          <Link className="nav-link" to="/about">
            About
          </Link>
        </li>
        <li className="nav-item ps-3 b pt-1">
          <Link className="nav-link" to="/pricing">
            Pricing
          </Link>
        </li>
        <li className="nav-item ps-3 b pt-1">
          <Link className="nav-link" to="/contact">
            Contact
          </Link>
        </li>
      </ul>
      <Link><BsCart2 className="fs-5 ms-3" style={{color:"#58597c"}}/></Link>
      <Link><RiNotification2Line className="fs-5 ms-3" style={{color:"#58597c"}}/></Link>
    </div>
  </div>
</nav>

                </div>
                
            </div>
        </div>
      </div>
    </>
  );
};

export default Header;
