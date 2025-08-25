import React from 'react'
import { useNavigate } from 'react-router-dom'
import '../../../src/index.css'

function Car(props) {
  const navigate = useNavigate();

  const handleNavigation = () => {
    navigate(`/car/${props.car.id}`);
  };

  return (
    <div className="car-card" onClick={handleNavigation}>
      {/* Overlay d'animation */}
      <div className="car-overlay"></div>
      
      {/* En-tête prix */}
      <div className="car-price-header">
        <div className="car-badge">New 21-Plate!</div>
        <div className="car-price">
          <h2>£ {props.car.price}<span>/mo</span></h2>
          <p className="car-duration">for {props.car.duration} months</p>
        </div>
      </div>

      {/* Image */}
      <img 
        src={props.car.img} 
        alt={props.car.name}
        className="car-image"
      />

      {/* Nom et description */}
      <div className="car-info">
        <h4 className="car-name">{props.car.name}</h4>
        <p className="car-description">{props.car.description}</p>
      </div>

      {/* Séparateur */}
      <hr className="car-divider" />

      {/* Contrôles */}
      <div className="car-controls">
        <p className="car-control-type">
          {props.car.control}
          <span className="car-control-value"> {props.car.type}</span>
        </p>
      </div>
    </div>
  );
}

export default Car;