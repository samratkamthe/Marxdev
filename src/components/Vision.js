import React from 'react'
import manualFlow from '../ManualFlow.jpg'
import AIIntegration from '../AIIntegration.jpg'




export default function Product() {


  return (
    <div>
      <div id='vision'>
        <img src={manualFlow} alt="" />
        <div id="our-vision">
          <h3>Our Vision</h3>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium maiores sed dolor necessitatibus. Fugiat consequatur vel assumenda unde omnis velit dicta modi fuga.</p>
        </div>
        <img src={AIIntegration} alt="" />
      </div>
    </div>
  )
}
