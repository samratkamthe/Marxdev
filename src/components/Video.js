import React from 'react'
import BackgroundVid from '../BackgroundFilm.mp4'

export const Video = () => {
  return (
    <div style={{position:'fixed', zIndex:-10}} >  <video
        className=" h-full w-full object-cover"
        autoPlay
        loop
        muted
        src={BackgroundVid}
      ></video></div>
  )
}
