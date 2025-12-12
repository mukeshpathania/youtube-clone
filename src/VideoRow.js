import React from 'react'
import "./VideoRow.css";

function VideoRow({views,subs,description,timestamp,channel,title,image}) {
  return (
    <div className='videorow'>
      <img src={image} alt=''/>
      <div className='title'>
        <h3>{title}</h3>
        <p className='headline'>
        {channel}
        <span className='videorow_subs'>
          <span className='subscriber'>•{subs}</span> subscribers 
        </span>
        {views} views •{timestamp}
        </p>
        <p className='desription'>{description}</p>
      </div>
    </div>
  )
}

export default VideoRow
