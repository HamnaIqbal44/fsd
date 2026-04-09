import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'


const Contact = () => {
  return (
<>
<Navbar/>
<div className="container mt-5">
  <div className="form" style={{display:"flex",flexDirection:"column",alignItems:"center"}} >
   
    <div className="contact-form">
      <span className="circle one" />
      <span className="circle two" />
      <form action="index.html" autoComplete="off">
        <h1 className="title" style={{width:"200px", margin:"30px auto"}}>Contact us</h1>
        <div className="input-container">
          <input type="text" id="name" className="input" placeholder="Username" style={{width:"300px" ,padding:"10px 10px",border:"2px solid grey",borderRadius:"8px",margin:"10px 0px"}}/>
        </div>
        <div className="input-container">
          <input type="email" id="email" className="input" placeholder="Email" style={{width:"300px",padding:"10px 10px" ,border:"2px solid grey",borderRadius:"8px",margin:"10px 0px"}}/>
        </div>
        <div className="input-container">
          <input type="text" id="organization" className="input" placeholder="Organization" style={{width:"300px",padding:"10px 10px" ,border:"2px solid grey",borderRadius:"8px",margin:"10px 0px"}} />
        </div>
        <div className="input-container textarea" >
          <textarea id="message" type="text" className="input" placeholder="Message" defaultValue={""} style={{width:"300px",padding:"10px 10px" ,border:"2px solid grey",borderRadius:"8px",margin:"10px 0px"}}/>
        </div>
        <div className="input-container">
          <input type="checkbox" id="checkbox" />
          <label id="checkbox" htmlFor="check">Check me</label>
        </div>
        <input type="submit" defaultValue="Submit" className="btn btn-success mt-3" style={{width:"150px",margin:"auto"}} />
      </form>
    </div>
  </div>
</div>


<Footer/>

</>
  )
}

export default Contact