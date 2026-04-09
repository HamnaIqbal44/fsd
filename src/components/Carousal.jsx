import React from 'react'

const Carousal = () => {
  return (
 <>
<div id="carouselExample" className="carousel slide" style={{height:"600px"}}>
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src="./images/pic1.jpg" className="d-block w-100" style={{height:"600px"}} alt="./images/pic1.jpg" />
    </div>
    <div className="carousel-item">
      <img src="./images/pic2.jpg" className="d-block w-100" style={{height:"600px"}} alt="./images/pic2.jpg" />
    </div>
    <div className="carousel-item">
      <img src="./images/pic3.jpg" className="d-block w-100" style={{height:"600px"}} alt="./images/pic3.jpg" />
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true" />
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true" />
    <span className="visually-hidden">Next</span>
  </button>
</div>
</>
  )
}

export default Carousal