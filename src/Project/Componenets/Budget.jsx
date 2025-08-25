import React, { useContext, useState, useRef, useEffect } from 'react'
import { Context } from '../../Mainn';
import '../../../src/index.css'

function Budget() {
  const context = useContext(Context);
  const [budgetValue, setBudgetValue] = useState(500); // Valeur par défaut
  const [isChanged, setIsChanged] = useState(false);
  const timeoutRef = useRef(null);

  // Trouver le prix maximum parmi les voitures
  const maxPrice = Math.max(...context.data.map(car => car.price), 1000);
  const minPrice = Math.min(...context.data.map(car => car.price), 0);

  const handleRangeChange = (event) => {
    const value = parseInt(event.target.value);
    setBudgetValue(value);
    setIsChanged(true);

    // Filtrer les voitures selon le budget
    const filteredCars = context.data.filter(car => car.price <= value);
    context.setCars(filteredCars);

    // Reset l'animation après un délai
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setIsChanged(false);
    }, 300);
  }

  // Reset l'animation quand le composant est démonté
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleResetBudget = () => {
    setBudgetValue(maxPrice);
    context.setCars(context.data); // Reset tous les filtres
    setIsChanged(true);
    
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setIsChanged(false);
    }, 300);
  }

  return (
    <div className="budget-container">
      <h3 className="budget-title">Budget</h3>
      
      <div className="budget-range">
        <input 
          type="range" 
          className="budget-slider"
          min={minPrice}
          max={maxPrice}
          step="50"
          value={budgetValue}
          onChange={handleRangeChange}
        />
        
        <div className={`budget-value ${isChanged ? 'changed' : ''}`}>
          £{budgetValue} / mois max
        </div>
        
        <div className="budget-limits">
          <span>£{minPrice}</span>
          <span>£{maxPrice}</span>
        </div>
      </div>

      <p className="budget-info">
        {context.data.length} voiture(s) dans votre budget
      </p>

      <button 
        className="btn btn-small"
        onClick={handleResetBudget}
        style={{
          width: '100%',
          padding: '8px',
          fontSize: '0.9rem',
          marginTop: '0.5rem'
        }}
      >
        🔄 Reset Budget
      </button>
    </div>
  )
}

export default Budget