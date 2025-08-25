import React from 'react'
import '../../../src/index.css'

function Pagination({ currentPage, totalPages, onPageChange, totalCars, carsPerPage }) {
  // Générer les numéros de page à afficher
  const getPageNumbers = () => {
    const pages = []
    const maxVisiblePages = 5
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, '...', totalPages)
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages)
      } else {
        pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages)
      }
    }
    
    return pages
  }

  if (totalPages <= 1) return null

  const indexOfFirstCar = (currentPage - 1) * carsPerPage + 1
  const indexOfLastCar = Math.min(currentPage * carsPerPage, totalCars)

  return (
    <div className="pagination-container">
      <div className="pagination-info">
        Showing {indexOfFirstCar}-{indexOfLastCar} of {totalCars} cars
      </div>
      
      <div className="pagination-controls">
        <button
          className={`pagination-btn ${currentPage === 1 ? 'disabled' : ''}`}
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          ← Previous
        </button>

        <div className="pagination-numbers">
          {getPageNumbers().map((page, index) => (
            page === '...' ? (
              <span key={index} className="pagination-ellipsis">...</span>
            ) : (
              <button
                key={index}
                className={`pagination-number ${currentPage === page ? 'active' : ''}`}
                onClick={() => onPageChange(page)}
              >
                {page}
              </button>
            )
          ))}
        </div>

        <button
          className={`pagination-btn ${currentPage === totalPages ? 'disabled' : ''}`}
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next →
        </button>
      </div>

      <div className="pagination-per-page">
        <span>Showing {carsPerPage} cars per page</span>
      </div>
    </div>
  )
}

export default Pagination