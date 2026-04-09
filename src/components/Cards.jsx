import React from 'react'

const Cards = () => {
  return (
   <>
   <div id="card" className="container mt-3">
  <div className="row">
    <div className="col">
      <div className="card" style={{width: 400}}>
        <img className="card-img-top" src="./images/pic1.jpg" alt="Card image" style={{width: '100%'}} />
        <div className="card-body">
          <h4 className="card-title">Web Development</h4>
          <p className="card-text">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Animi autem fugiat id eius ducimus distinctio dolore porro.</p>
          <a href="#" className="btn btn-success">Explore More</a>
        </div>
      </div>
    </div>
    <div className="col">
      <div className="card" style={{width: 400}}>
        <img className="card-img-top" src="./images/pic2.jpg" alt="Card image" style={{width: '100%'}} />
        <div className="card-body">
          <h4 className="card-title">Software Development</h4>
          <p className="card-text">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Animi autem fugiat id eius ducimus distinctio dolore porro.</p>
          <a href="#" className="btn btn-success">Explore More</a>
        </div>
      </div>
    </div>
    <div className="col">
      <div className="card" style={{width: 400}}>
        <img className="card-img-top" src="./images/pic3.jpg" alt="Card image" style={{width: '100%'}} />
        <div className="card-body">
          <h4 className="card-title">CMS Development</h4>
          <p className="card-text">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Animi autem fugiat id eius ducimus distinctio dolore porro.</p>
          <a href="#" className="btn btn-success">Explore More</a>
        </div>
      </div>
    </div>
  </div>
</div>
</>
  )
}

export default Cards