import React from 'react'

const Progress = () => {
  return (
    <>
        <div id="progress" className="container mt-5">
  <div className="row">
    <div className="col">
      <h4>HTML</h4>
      <div className="progress">
        <div className="progress-bar bg-warning" style={{width: '60%'}}>60%</div>
      </div>
      <h4>CSS</h4>
      <div className="progress">
        <div className="progress-bar bg-danger" style={{width: '70%'}}>70%</div>
      </div>
      <h4>Bootstrap</h4>
      <div className="progress">
        <div className="progress-bar bg-success" style={{width: '80%' }}>80%</div>
      </div>
    </div>
    <div className="col">
      <div className="row">
        <div className="col">
          <h4>PUNJAB <br /><span className="badge bg-warning">800</span></h4>
        </div>
        <div className="col">
          <h4>BALOCH <br /><span className="badge bg-primary">600</span></h4>
        </div>
      </div>
      <div className="row">
        <div className="col">
          <h4>KPK <br /><span className="badge bg-success">450</span></h4>
        </div>
        <div className="col">
          <h4>SINDH <br /><span className="badge bg-danger">700</span></h4>
        </div>
      </div>
    </div>
  </div>
</div>
</>
  )
}

export default Progress