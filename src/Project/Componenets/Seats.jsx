import React, { useContext, useState } from 'react'
import { Context } from '../../Mainn'
import '../../../src/index.css'

function Seats() {
  const context = useContext(Context)
  const [selectedSeats, setSelectedSeats] = useState([])

  // Options de nombre de places (vous pouvez les modifier selon vos besoins)
  const seatOptions = [2, 4, 5, 7, 8]

  const handleSeatSelection = (seats) => {
    let newSelectedSeats
    if (selectedSeats.includes(seats)) {
      // Désélectionner
      newSelectedSeats = selectedSeats.filter(s => s !== seats)
    } else {
      // Sélectionner
      newSelectedSeats = [...selectedSeats, seats]
    }
    
    setSelectedSeats(newSelectedSeats)

    // Filtrer les voitures
    if (newSelectedSeats.length === 0) {
      context.setCars(context.data) // Afficher toutes les voitures si aucun filtre
    } else {
      const filteredCars = context.data.filter(car => 
        newSelectedSeats.includes(car.seats)
      )
      context.setCars(filteredCars)
    }
  }

  const handleResetSeats = () => {
    setSelectedSeats([])
    context.setCars(context.data)
  }

  return (
    <div className="seats-container">
      <h3 className="seats-title">Number of Seats</h3>
      
      <div className="seats-options">
        {seatOptions.map(seats => (
          <button
            key={seats}
            className={`seat-btn ${selectedSeats.includes(seats) ? 'selected' : ''}`}
            onClick={() => handleSeatSelection(seats)}
          >
            <span className="seat-icon">💺</span>
            {seats} {seats === 1 ? 'seat' : 'seats'}
          </button>
        ))}
      </div>

      {selectedSeats.length > 0 && (
        <div className="seats-selection">
          <p className="seats-selected">
            Selected: {selectedSeats.sort((a, b) => a - b).join(', ')} seats
          </p>
          <button 
            className="seats-reset"
            onClick={handleResetSeats}
          >
            ✕ Clear
          </button>
        </div>
      )}

      <p className="seats-info">
        {context.data.length} car(s) match your selection
      </p>
    </div>
  )
}

export default Seats