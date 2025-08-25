import React, { useState } from 'react'
import '../../../src/index.css'

function Location() {
  const [val, setVal] = useState('');

  const handlechangevalue = (e) => {
    setVal(e.target.value);
  }

  return (
    <div className="location-container">
      <h2 className="location-title">Your Location</h2>
      <input 
        type="text" 
        className="location-input"
        placeholder="Enter your location Postcode"  
        onChange={handlechangevalue} 
        value={val}
      />
      {val && <p className="location-value">📍 Location: {val}</p>}
      <p className="location-info">See cars that can be delivered to your location</p>
    </div>
  )
}

export default Location