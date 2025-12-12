import React from 'react';
import "./SearchPage.css";
import ChannelRow from './ChannelRow';
import VideoRow from "./VideoRow";
import TuneIcon from '@mui/icons-material/Tune';
// import { ClassNames } from '@emotion/react';

function SearchPage() {
  return (
    <div className='searchpage'>
      <div className='searchpage_filter'>
        <TuneIcon/>
        <h2>Filter</h2>
      </div>
      <hr/>

      <ChannelRow
      image ="https://imgs.search.brave.com/V8T5CZiEr59GSwbCO9zzIGsvO5c6kNlfXxujv7qg5Xg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzU1Lzcz/L2I2LzU1NzNiNmVm/NTJmY2Q1NWYzMWQ4/NDQ0YTIzNmE5MDc1/LmpwZw"
      channel ="Mukesh Pathania"
      verified
      subs = "2.5M"
      noOfvideos = "105"
      description ="Welcome to my youtube channel"
      />
      <hr/>

      <VideoRow
      views="3.8M"
      subs="2.5M"
      description="Hey welcome to my youtube channel"
      timestamp="1 hour ago"
      channel="Mukesh Pathania"
      title="🔴 Let's Build a YouTube Clone with REACT JS for Beginners"
      image="https://imgs.search.brave.com/ti8TlnlzgLZNwlcid5XIR3sl-95wFrT4xSdbXxSsDoU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzExLzM3LzcxLzAz/LzM2MF9GXzExMzc3/MTAzNzFfd3NpQkJP/RXA5eUpXejFpNmNx/bkxCNmVLRDBrTGNJ/NlEuanBn"
      />
    </div>
  )
}

export default SearchPage
