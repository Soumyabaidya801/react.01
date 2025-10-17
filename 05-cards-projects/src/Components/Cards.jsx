import React from 'react'

const Cards= (props) => {
    console.log(props)
  return (
    <div className='card'>

          <div>
            <div className="top">
            <img src={props.Logo} alt="" />
            <button>Sava</button>
          </div>
          <div className='center'>
           <h3>{props.company}<span>{props.Date}</span></h3>
           <h2>{props.post}</h2>
           <div className='tag'>
              <h4>{props.tag1}</h4>
              <h4>{props.tag2}</h4>
            </div>     
          </div>
          </div>

          <div className="bottom">
          <div>
            <h3>${props.pay}/hours</h3>
            <p>{props.location}</p>
          </div>
             <button>Apply Now</button>
          </div>
      </div>
  )
}

export default Cards;