import React from 'react';
import "./ChannelRow.css";
import { Avatar } from '@mui/material';
import VerifiedIcon from '@mui/icons-material/Verified';

function ChannelRow({image,
      channel,
      verified,
      subs,
      noOfvideos,
      description}) {
  return (
    <div className='channelrow'>
      <Avatar className='channelrow_logo'
      alt={channel} src={image}/>
      <div className='channelrow_text'>
        <h4>{channel} {verified && <VerifiedIcon/>}</h4>
        <p>
            {subs} subscribers {noOfvideos} videos
        </p>
        <p>{description}</p>
      </div>
    </div>
  )
}

export default ChannelRow
