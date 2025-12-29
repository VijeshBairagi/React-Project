import React from 'react'

function Card({card}) {
  return (
    <div className='card'>
      <div className="carnd-front">?</div>
      <div className="card-back">{card}</div>
    </div>
  )
}

export default Card