import React from 'react'

const Pricing = () => {
  return (
    <div>
      <div className="row justify-content-center">
        <div className="col-12 col-sm-10 mx-auto">
          <div className="row">
            <div className="col-sm-5" data-aos="fade-up" data-aos-duration="1500">
              <h2 className='heading4'>Pricing Plan</h2>
              <p className='heading3'>Stop wasting time and money designing and managing a <br />
              website that doesn’t get results. Happiness guaranteed!Stop <br />
              wasting time and money designing and managing a website <br />
              that doesn’t get results. Happiness guaranteed
              </p>
            </div>
            <div className="col-sm-7" data-aos="fade-up" data-aos-duration="1500">
              <div className="row justify-content-center">
                <div className="col-12 col-sm-6">
                  <b>Basic Design</b>
                  <h3 className='pt-1 heading3'>Web Development</h3>
                  <h1 className='text-primary'>$ 29.00 </h1>
                  <p className='pt-3 heading3'>Carefully Design</p>
                  <p className='heading3'>Components</p>
                  <p className='heading3'>Amazing Example</p>
                  <p className='heading3'>Friendly support team</p>
                  <p className='heading3'>Awesome Team</p>
                  <button className='btn btn-primary px-4 py-2 rounded-5 mb-3'>Get Started </button>
                </div>
                <div className="col-12 col-sm-6" style={{alignItem:"center"}}>
                  <b>Basic Design</b>
                  <h3 className='heading3'>Design & Development</h3>
                  <h1 className='text-primary'>$ 29.00 </h1>
                  <p className='pt-3 heading3'>Carefully Design</p>
                  <p className='heading3'>Components</p>
                  <p className='heading3'>Amazing Example</p>
                  <p className='heading3'>Friendly support team</p>
                  <p className='heading3'>Awesome Team</p>
                  <button className='btn btn-primary px-4 py-2 rounded-5 mb-3'>Get Started </button> 
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Pricing
