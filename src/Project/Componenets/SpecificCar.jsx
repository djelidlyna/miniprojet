import React, { useState } from "react";
import '../../../src/index.css'

function SpecificCar() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    carRequest: "",
    timeline: "This month",
    newsletter: false
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Formulaire soumis:", formData);
    // Ici vous ajouterez la logique d'envoi du formulaire
    alert("Merci ! Nous vous contacterons bientôt pour votre recherche de voiture.");
  };

  return (
    <div className="specific-car">
      <div className="specific-car-container">
        <h2>Looking for a specific car?</h2>
        <p>
          Let us know what car you are looking for, and we'll be in touch!
        </p>
        
        <form className="specific-car-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <input 
              type="text" 
              name="name"
              placeholder="Your name *" 
              value={formData.name}
              onChange={handleInputChange}
              required 
            />
          </div>

          <div className="form-group">
            <input 
              type="email" 
              name="email"
              placeholder="Your email address *" 
              value={formData.email}
              onChange={handleInputChange}
              required 
            />
          </div>

          <div className="form-group">
            <input 
              type="tel" 
              name="phone"
              placeholder="Your telephone / mobile *" 
              value={formData.phone}
              onChange={handleInputChange}
              required 
            />
          </div>

          <div className="form-group">
            <input 
              type="text" 
              name="carRequest"
              placeholder="What are you looking for? *" 
              value={formData.carRequest}
              onChange={handleInputChange}
              required 
            />
          </div>

          <div className="form-group">
            <label>When do you want a car?</label>
            <select 
              name="timeline"
              value={formData.timeline}
              onChange={handleInputChange}
            >
              <option value="This month">This month</option>
              <option value="Within 3 months">Within 3 months</option>
              <option value="Within 6 months">Within 6 months</option>
              <option value="6 months +">6 months +</option>
            </select>
          </div>

          <div className="check-container">
            <input 
              type="checkbox" 
              id="newsletter"
              name="newsletter"
              className="check-input"
              checked={formData.newsletter}
              onChange={handleInputChange}
            />
            <label htmlFor="newsletter">
              I would like to receive updates about discounts, special offers,
              news and events from Drover.
            </label>
          </div>

          <div className="btn-container">
            <button type="submit" className="btn">
              Find my car 🚗
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SpecificCar;