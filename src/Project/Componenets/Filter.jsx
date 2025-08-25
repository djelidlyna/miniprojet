import React, { useContext, useState } from 'react'
import { Context } from '../../Mainn.jsx'
import '../../../src/index.css'

function Filter() {
  const context = useContext(Context);
  const [sortingicon, setSortingIcon] = useState(0);

  const handleSearchCars = (event) => {
    let val = event.target.value;
    const filteredCars = context.data.filter(car => 
      car.name.toLowerCase().includes(val.toLowerCase())
    );
    context.setCars(filteredCars);
  }

  const handleSortCars = (event) => {
    let val = event.target.value;
    let sortedCars;

    if (val === "price_low") {
      sortedCars = [...context.data].sort((a, b) => a.price - b.price);
      setSortingIcon(-1);
    } else if (val === "price_high") {
      sortedCars = [...context.data].sort((a, b) => b.price - a.price);
      setSortingIcon(1);
    } else {
      sortedCars = [...context.data];
      setSortingIcon(0);
    }
    context.setCars(sortedCars);
  }

  return (
    <div className='filter-container'> 
      <h3 className="filter-title">Models Available</h3>
      
      <div className="filter-content">
        {/* Barre de recherche */}
        <div className="filter-search">
          <input 
            type="text" 
            placeholder="Search models..."  
            onChange={handleSearchCars} 
          />
        </div>

        {/* Options de tri */}
        <div className="filter-sort">
          <span className="sort-label">Sort by:</span>
          
          {/* Indicateur de tri actif */}
          <div 
            className="sort-indicator" 
            data-sort={sortingicon === -1 ? "low" : sortingicon === 1 ? "high" : ""}
          >
            {sortingicon === -1 ? "Low to High" : 
             sortingicon === 1 ? "High to Low" : "Best Value"}
          </div>

          <select className="sort-select" onChange={handleSortCars}>
            <option value="best_value">Best value</option>
            <option value="price_low">Price: Low to High</option>
            <option value="price_high">Price: High to Low</option>
          </select>
        </div>
      </div>
    </div>
  )
}

export default Filter