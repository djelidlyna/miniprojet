import React, { useContext } from 'react'
import { Context } from '../../Mainn';
import '../../../src/index.css'

function Booking() {
  const context = useContext(Context);

  const handlefiltercardbyduration = (event) => {
    let value = event.target.value;
    switch(value){
      case "any duration":
        context.setCars(context.data);
        break;
      case "1-6":
        context.setCars(context.data.filter(car => car.duration >= 1 && car.duration <= 6));
        break;
      case "6-12":
        context.setCars(context.data.filter(car => car.duration >= 6 && car.duration <= 12));
        break;
      case "13-24":
        context.setCars(context.data.filter(car => car.duration >= 13 && car.duration <= 24));
        break;
      case "24+":
        context.setCars(context.data.filter(car => car.duration >= 24));
        break;
      default:
        context.setCars(context.data);
    }
  }

  return (
    <div className='booking-container'>
      <h2 className="booking-title">Booking Options</h2>
      <select className="booking-select" onChange={handlefiltercardbyduration}>
        <option value="any duration">Any Duration</option>
        <option value="1-6">1-6 months</option>
        <option value="6-12">6-12 months</option>
        <option value="13-24">13-24 months</option>
        <option value="24+">24+ months</option>
      </select>
    </div>
  )
}

export default Booking;