import React from 'react'

const Card = ({title, desc,btn}) => {
  
  return (
    <div className='card' style={{height: "250px" , width: '250px' , border:'1px solid black', padding:'10px', }}>
          <div className="title">{title}</div>
          <div className="description">{desc}.</div>
          <button>{btn}</button>
    </div>
  )
}

export default Card
