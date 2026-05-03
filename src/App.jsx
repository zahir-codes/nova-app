import React from "react";
import "bootstrap/dist/css/bootstrap.css"
import "bootstrap/dist/js/bootstrap.bundle.js"
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./Components/Header"
import Footer from "./Components/Footer"
import Home from "./Components/Home"
import Feature from "./Components/Feature"
import About from "./Components/About"
import Pricing from "./Components/Pricing"
import Contact from "./Components/Contact"
import NotFound from "./Components/NotFound"

const App = () => {
  return (
    <>
      <div className="container-fluid">
        <BrowserRouter>
        <Header/>
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/feature" element={<Feature/>} />
            <Route path="/about" element={<About/>} />
            <Route path="/pricing" element={<Pricing/>} />
            <Route path="/contact" element={<Contact/>} />
            <Route path="*" element={<NotFound/>} />
          </Routes>
          <Footer/>
        </BrowserRouter>
      </div>
    </>
  );
};

export default App;
