import React from 'react'

const Footer = () => {
  return (
   <>
 <div className="footer mt-5 p-5 bg-success" style={{width: '100%', color: 'white'}}>
  <div className="row">
    <div className="col">
      <h2>Contact Details</h2>
      <div className="details pt-3">
        <h3 className="h5"><span className="material-symbols-outlined">
            home </span> Pakistan</h3>
        <h3 className="h5"><span className="material-symbols-outlined">
            phone </span> +193930303</h3>
        <h3 className="h5"><span className="material-symbols-outlined">
            email </span> mern10developer@gmail.com</h3>
      </div>
    </div>
    <div className="col center">
      <h2>Menu</h2>
      <ul className="navbar-nav me-auto">
        <li className="nav-item">
          <a className="nav-link" href="javascript:void(0)">HOME</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="javascript:void(0)">About</a>
        </li>
       
        <li className="nav-item">
          <a className="nav-link" href="javascript:void(0)">CONTACT</a>
        </li>
      </ul>
    </div>
    {/* <div class="col center">
          <h2>Guides</h2>
          <ul class="navbar-nav me-auto">
              <li class="nav-item">
                <a class="nav-link" href="javascript:void(0)">GETTING STARTED</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="javascript:void(0)">STARTER TEMPLATE</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="javascript:void(0)">WEBPACK</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="javascript:void(0)">PARCEL</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="javascript:void(0)">VITE</a>
              </li>
            </ul>
      </div> */}
    <div className="col center">
      <h2>Projects</h2>
      <ul className="navbar-nav me-auto">
        <li className="nav-item">
          <a className="nav-link" href="javascript:void(0)">React</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="javascript:void(0)">Exprees</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="javascript:void(0)">Node</a>
        </li>
    
      </ul>
    </div>
    <div className="col">
      <h2>Social Media</h2>
      <div className="details pt-3">
        <i className="bi bi-facebook">  Facebook</i><br />
        <i className="bi bi-instagram">  Instagram</i><br />
        <i className="bi bi-linkedin">  LinkedIn</i><br />
     
      </div>
    </div>
  </div>
</div>
</>
  )
}

export default Footer