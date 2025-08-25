import React, { useContext, useState } from 'react'
import { Context } from '../../Mainn.jsx'
import Savecode from './Savecode.jsx'
import Location from './Location.jsx'
import Booking from './Booking.jsx'
import Budget from './Budget.jsx'
import Makesearch from './Makesearch.jsx'
import Seats from './Seats.jsx'
import Filter from './Filter.jsx'
import Car from './Car.jsx'
import Pagination from './Pagination.jsx'
import SpecificCar from './SpecificCar.jsx'

function Home() {
  const context = useContext(Context)
  const [currentPage, setCurrentPage] = useState(1)
  const carsPerPage = 4 // Définition de carsPerPage

  // Calculer les voitures à afficher pour la page actuelle
  const indexOfLastCar = currentPage * carsPerPage
  const indexOfFirstCar = indexOfLastCar - carsPerPage
  const currentCars = context.data.slice(indexOfFirstCar, indexOfLastCar)

  // Fonction pour changer de page
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div>
      <main>
        <div className='row'>
          {/* Colonne gauche */}
          <div className="col-3">
            <Location />
            <Booking />
            <Budget />
            
            <Seats />
          </div>

          {/* Colonne droite */}
          <div className="col-9">
            <Filter />
            
            <div className="cars">
              {currentCars.map((car) => (
                <Car key={car.id} car={car} />
              ))}
            </div>

            {context.data.length > carsPerPage && (
              <Pagination 
                currentPage={currentPage}
                totalPages={Math.ceil(context.data.length / carsPerPage)}
                onPageChange={handlePageChange}
                totalCars={context.data.length}
                carsPerPage={carsPerPage}
              />
            )}
            
            <SpecificCar />
          </div>
        </div>
      </main>
    </div>
  )
}

export default Home