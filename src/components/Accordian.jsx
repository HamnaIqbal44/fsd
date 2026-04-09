import React from 'react'

const Accordian = () => {
  return (
    <>
   <div id="footer" className="container mt-5">
  <div className="row">
    <div className="col">
      <div id="accordion">
        <div className="card">
          <div className="card-header bg-success">
            <a className="btn bg-success" data-bs-toggle="collapse" href="#collapseOne">
              Question No #1
            </a>
          </div>
          <div id="collapseOne" className="collapse show" data-bs-parent="#accordion">
            <div className="card-body">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-header bg-warning">
            <a className="collapsed btn" data-bs-toggle="collapse" href="#collapseTwo">
              Question No #2
            </a>
          </div>
          <div id="collapseTwo" className="collapse" data-bs-parent="#accordion">
            <div className="card-body">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-header bg-danger">
            <a className="collapsed btn" data-bs-toggle="collapse" href="#collapseThree">
              Question No #3
            </a>
          </div>
          <div id="collapseThree" className="collapse" data-bs-parent="#accordion">
            <div className="card-body">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="col">
      <div id="accordion">
        <div className="card">
          <div className="card-header bg-success">
            <a className="btn" data-bs-toggle="collapse" href="#collapseFour">
              Question No #4
            </a>
          </div>
          <div id="collapseFour" className="collapse show" data-bs-parent="#accordion">
            <div className="card-body">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-header bg-warning">
            <a className="collapsed btn" data-bs-toggle="collapse" href="#collapse2">
              Question No #5
            </a>
          </div>
          <div id="collapse2" className="collapse" data-bs-parent="#accordion">
            <div className="card-body ">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-header bg-danger">
            <a className="collapsed btn" data-bs-toggle="collapse" href="#collapse3">
              Question No #6
            </a>
          </div>
          <div id="collapse3" className="collapse" data-bs-parent="#accordion">
            <div className="card-body">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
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

export default Accordian