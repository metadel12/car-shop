import React from 'react';

const CarCard = ({ car, onViewDetails, onContact }) => {
  return (
    <div className="car-card">
      <div className="car-image">
        <img src={car.images[0]} alt={car.name} />
        <div className="car-badge">{car.year}</div>
      </div>
      <div className="car-content">
        <div className="car-header">
          <h3 className="car-name">{car.name}</h3>
          <span className="car-category">{car.model}</span>
        </div>
        <p className="car-model">{car.model}</p>
        
        <div className="price-section">
          <span className="price">${car.price.toLocaleString()}</span>
          <span className="finance">or ${Math.round(car.price / 60)}/mo</span>
        </div>

        <div className="car-features">
          {car.features.slice(0, 3).map((feature, index) => (
            <span key={index} className="feature-tag">
              {feature}
            </span>
          ))}
        </div>

        <div className="card-actions">
          <button 
            className="btn-view"
            onClick={() => onViewDetails(car)}
          >
            View Details
          </button>
          <button 
            className="btn-test-drive"
            onClick={() => onContact('testDrive')}
          >
            Test Drive
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarCard;