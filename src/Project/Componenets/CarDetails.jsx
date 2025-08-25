import React, { useContext, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Context } from '../../Mainn.jsx'
import '../../../src/index.css'

function CarDetails() {
  const params = useParams();
  const navigate = useNavigate();
  const appContext = useContext(Context);
  const [currentImage, setCurrentImage] = useState(0);
  
  // Vérifications de sécurité
  if (!appContext || !appContext.data || !params.id) {
    return (
      <div className="car-details-loading">
        <div className="loading-spinner"></div>
        <p>Chargement en cours...</p>
      </div>
    );
  }

  const carId = parseInt(params.id);
  const car = appContext.data.find(car => car.id === carId);

  if (!car) {
    return (
      <div className="car-details-error">
        <div className="error-icon">🚗</div>
        <h3>Voiture non trouvée</h3>
        <p>La voiture que vous recherchez n'existe pas.</p>
        <button onClick={() => navigate('/')} className="btn-primary">
          ← Retour à l'accueil
        </button>
      </div>
    );
  }

  const handleBookNow = () => {
    alert(`Réservation de ${car.name} confirmée ! 🎉`);
  };

  const handleContact = () => {
    alert(`Contact pour ${car.name} : 020 3848 4000`);
  };

  return (
    <div className="car-details-container">
      {/* Breadcrumb */}
      <nav className="breadcrumb">
        <button onClick={() => navigate('/')} className="breadcrumb-back">
          ← Retour aux voitures
        </button>
        <span> / </span>
        <span className="breadcrumb-current">{car.name}</span>
      </nav>

      <section className="car-details-card">
        {/* En-tête */}
        <div className="car-header">
          <div className="car-badge">Nouvelle Plaque 21 !</div>
          <div className="car-price-section">
            <h2 className="car-price">£{car.price}<span>/mois</span></h2>
            <p className="car-duration">pour {car.duration} mois</p>
          </div>
        </div>

        {/* Gallery d'images */}
        <div className="car-gallery">
          <div className="car-main-image">
            <img 
              src={car.img} 
              alt={car.name}
              className="car-image"
            />
            <div className="image-badge">⭐ Premium</div>
          </div>
          
          
        </div>

        {/* Informations principales */}
        <div className="car-info-section">
          <h1 className="car-title">{car.name}</h1>
          <p className="car-description">{car.description}</p>
          
          <div className="car-specs">
            <div className="spec-item">
              <span className="spec-icon">⚙️</span>
              <div className="spec-content">
                <span className="spec-label">Transmission</span>
                <span className="spec-value">{car.control}</span>
              </div>
            </div>
            
            <div className="spec-item">
              <span className="spec-icon">⛽</span>
              <div className="spec-content">
                <span className="spec-label">Carburant</span>
                <span className="spec-value">{car.type}</span>
              </div>
            </div>
            
            <div className="spec-item">
              <span className="spec-icon">💺</span>
              <div className="spec-content">
                <span className="spec-label">Sièges</span>
                <span className="spec-value">{car.seats || 5} places</span>
              </div>
            </div>
          </div>
        </div>

        {/* Séparateur */}
        <hr className="section-divider" />

        {/* Caractéristiques détaillées */}
        <div className="car-features">
          <h3>Caractéristiques</h3>
          <div className="features-grid">
            <div className="feature">
              <span className="feature-icon">🔒</span>
              <span>Climatisation automatique</span>
            </div>
            <div className="feature">
              <span className="feature-icon">📱</span>
              <span>Apple CarPlay/Android Auto</span>
            </div>
            <div className="feature">
              <span className="feature-icon">🚗</span>
              <span>Caméra de recul</span>
            </div>
            <div className="feature">
              <span className="feature-icon">⚡</span>
              <span>Chargement rapide</span>
            </div>
            <div className="feature">
              <span className="feature-icon">🛡️</span>
              <span>Airbags multiples</span>
            </div>
            <div className="feature">
              <span className="feature-icon">🔊</span>
              <span>Système audio premium</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="car-actions">
          <button className="btn-primary btn-large" onClick={handleBookNow}>
            🚀 Réserver maintenant
          </button>
          <button className="btn-secondary btn-large" onClick={handleContact}>
            📞 Nous contacter
          </button>
        </div>

        {/* Garanties */}
        <div className="car-guarantees">
          <div className="guarantee">
            <span className="guarantee-icon">✅</span>
            <div>
              <h4>Garantie complète</h4>
              <p>Incluse pendant toute la durée du contrat</p>
            </div>
          </div>
          <div className="guarantee">
            <span className="guarantee-icon">🛠️</span>
            <div>
              <h4>Entretien inclus</h4>
              <p>Tous les entretiens et réparations couverts</p>
            </div>
          </div>
          <div className="guarantee">
            <span className="guarantee-icon">🔄</span>
            <div>
              <h4>Flexibilité</h4>
              <p>Annulation possible à tout moment</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CarDetails