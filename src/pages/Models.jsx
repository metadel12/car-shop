import React, { useState } from "react";
import CarCard from "../components/CarCard";
import "../styles/models.css";

const models = [
  { 
    id: 1, 
    name: "Toyota Corolla", 
    model: "Sedan", 
    year: 2024, 
    price: 24500, 
    images: [
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1621135802920-133df287f89c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    ],
    fuelType: "Hybrid",
    transmission: "Automatic",
    mileage: "45 MPG",
    features: ["Apple CarPlay", "Android Auto", "Lane Assist", "Adaptive Cruise Control"],
    description: "The reliable and fuel-efficient Toyota Corolla perfect for daily commuting.",
    contact: {
      phone: "+1 (555) 123-4567",
      email: "sales@carshop.com",
      instagram: "@carshop_toyota"
    }
  },
  { 
    id: 2, 
    name: "Honda Civic", 
    model: "Sedan", 
    year: 2024, 
    price: 28500, 
    images: [
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1603587074812-5ae5c6e1e1a3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1603587074812-5ae5c6e1e1a3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    ],
    fuelType: "Gasoline",
    transmission: "CVT",
    mileage: "38 MPG",
    features: ["LED Headlights", "Honda Sensing", "Wireless Charging", "Sunroof"],
    description: "Sporty design with advanced technology features for the modern driver.",
    contact: {
      phone: "+1 (555) 123-4568",
      email: "sales@carshop.com",
      instagram: "@carshop_honda"
    }
  },
  { 
    id: 3, 
    name: "Ford Mustang", 
    model: "Coupe", 
    year: 2024, 
    price: 42500, 
    images: [
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    ],
    fuelType: "Gasoline",
    transmission: "Manual",
    mileage: "22 MPG",
    features: ["5.0L V8 Engine", "Performance Package", "Recaro Seats", "Active Exhaust"],
    description: "American muscle with legendary performance and iconic styling.",
    contact: {
      phone: "+1 (555) 123-4569",
      email: "sales@carshop.com",
      instagram: "@carshop_ford"
    }
  },
  { 
    id: 4, 
    name: "BMW 3 Series", 
    model: "Luxury Sedan", 
    year: 2024, 
    price: 48500, 
    images: [
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1555353540-64580b51c258?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    ],
    fuelType: "Gasoline",
    transmission: "Automatic",
    mileage: "32 MPG",
    features: ["M Sport Package", "Premium Sound", "Heated Seats", "Panoramic Sunroof"],
    description: "Ultimate driving machine with luxury appointments and sporty performance.",
    contact: {
      phone: "+1 (555) 123-4570",
      email: "sales@carshop.com",
      instagram: "@carshop_bmw"
    }
  },
  { 
    id: 5, 
    name: "Tesla Model 3", 
    model: "Electric", 
    year: 2024, 
    price: 42900, 
    images: [
      "https://images.unsplash.com/photo-1560958089-b8a1929cea89?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1560958089-b8a1929cea89?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    ],
    fuelType: "Electric",
    transmission: "Automatic",
    mileage: "134 MPGe",
    features: ["Autopilot", "Premium Interior", "Over-the-Air Updates", "Supercharging"],
    description: "Zero emissions with instant torque and cutting-edge technology.",
    contact: {
      phone: "+1 (555) 123-4571",
      email: "sales@carshop.com",
      instagram: "@carshop_tesla"
    }
  },
  { 
    id: 6, 
    name: "Mercedes-Benz C-Class", 
    model: "Luxury Sedan", 
    year: 2024, 
    price: 51200, 
    images: [
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    ],
    fuelType: "Gasoline",
    transmission: "Automatic",
    mileage: "29 MPG",
    features: ["MBUX System", "Burmester Sound", "Ambient Lighting", "Driver Assistance"],
    description: "Sophisticated luxury with advanced technology and premium comfort.",
    contact: {
      phone: "+1 (555) 123-4572",
      email: "sales@carshop.com",
      instagram: "@carshop_mercedes"
    }
  }
];

function Models() {
  const [selectedCar, setSelectedCar] = useState(null);
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeModal, setActiveModal] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const filteredModels = models
    .filter(car => {
      const matchesSearch = car.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          car.model.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filter === "all" || car.model.toLowerCase().includes(filter.toLowerCase());
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price":
          return a.price - b.price;
        case "year":
          return b.year - a.year;
        case "name":
        default:
          return a.name.localeCompare(b.name);
      }
    });

  const handleContact = (type, value) => {
    switch (type) {
      case 'phone':
        setActiveModal('phone');
        break;
      case 'email':
        setActiveModal('email');
        break;
      case 'instagram':
        window.open(`https://instagram.com/${value.replace('@', '')}`, '_blank');
        break;
      case 'message':
        setActiveModal('message');
        break;
      case 'testDrive':
        setActiveModal('testDrive');
        break;
      default:
        break;
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${formData.name}! Your message has been sent successfully.`);
    setFormData({ name: "", email: "", phone: "", message: "" });
    setActiveModal(null);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleCallNow = () => {
    window.open('tel:+15551234500');
  };

  return (
    <div className="models-page">
      {/* Hero Section */}
      <section className="models-hero">
        <div className="hero-background">
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <h1 className="hero-title">
            Discover Your Dream Car
          </h1>
          <p className="hero-subtitle">
            Explore our premium collection of vehicles with advanced 3D views and detailed specifications
          </p>
          <div className="hero-stats">
            <div className="stat">
              <div className="stat-number">50+</div>
              <div className="stat-label">Premium Cars</div>
            </div>
            <div className="stat">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Support</div>
            </div>
            <div className="stat">
              <div className="stat-number">100%</div>
              <div className="stat-label">Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="filters-section">
        <div className="container">
          <div className="filters-grid">
            <div className="search-box">
              <input
                type="text"
                placeholder="Search cars by name or model..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
              <span className="search-icon">🔍</span>
            </div>
            
            <div className="filter-group">
              <label>Filter by Type:</label>
              <select 
                value={filter} 
                onChange={(e) => setFilter(e.target.value)}
                className="filter-select"
              >
                <option value="all">All Types</option>
                <option value="sedan">Sedan</option>
                <option value="coupe">Coupe</option>
                <option value="luxury">Luxury</option>
                <option value="electric">Electric</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Sort by:</label>
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="filter-select"
              >
                <option value="name">Name</option>
                <option value="price">Price</option>
                <option value="year">Year</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Cars Grid */}
      <section className="cars-section">
        <div className="container">
          <div className="cars-grid">
            {filteredModels.map(car => (
              <CarCard 
                key={car.id} 
                car={car} 
                onViewDetails={setSelectedCar}
                onContact={handleContact}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Car Details Modal */}
      {selectedCar && (
        <div className="modal-overlay" onClick={() => setSelectedCar(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button 
              className="close-btn"
              onClick={() => setSelectedCar(null)}
            >
              ×
            </button>
            
            <div className="modal-grid">
              <div className="car-images">
                <div className="image-slider">
                  {selectedCar.images.map((image, index) => (
                    <img 
                      key={index}
                      src={image} 
                      alt={`${selectedCar.name} ${index + 1}`}
                      className="slider-image"
                    />
                  ))}
                </div>
              </div>

              <div className="car-details">
                <h2>{selectedCar.name}</h2>
                <p className="car-model">{selectedCar.model} • {selectedCar.year}</p>
                
                <div className="price-section">
                  <span className="price">${selectedCar.price.toLocaleString()}</span>
                  <span className="finance">or $399/month</span>
                </div>

                <div className="specs-grid">
                  <div className="spec">
                    <span className="spec-label">Fuel Type</span>
                    <span className="spec-value">{selectedCar.fuelType}</span>
                  </div>
                  <div className="spec">
                    <span className="spec-label">Transmission</span>
                    <span className="spec-value">{selectedCar.transmission}</span>
                  </div>
                  <div className="spec">
                    <span className="spec-label">Mileage</span>
                    <span className="spec-value">{selectedCar.mileage}</span>
                  </div>
                </div>

                <div className="features">
                  <h4>Key Features</h4>
                  <div className="features-list">
                    {selectedCar.features.map((feature, index) => (
                      <span key={index} className="feature-tag">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="description">{selectedCar.description}</p>

                <div className="contact-actions">
                  <h4>Contact Us About This Car</h4>
                  <div className="contact-buttons">
                    <button 
                      className="contact-btn phone"
                      onClick={() => handleContact('phone', selectedCar.contact.phone)}
                    >
                      📞 Call Now
                    </button>
                    <button 
                      className="contact-btn email"
                      onClick={() => handleContact('email', selectedCar.contact.email)}
                    >
                      ✉️ Send Email
                    </button>
                    <button 
                      className="contact-btn instagram"
                      onClick={() => handleContact('instagram', selectedCar.contact.instagram)}
                    >
                      📷 Instagram
                    </button>
                  </div>
                </div>

                <button 
                  className="test-drive-btn"
                  onClick={() => handleContact('testDrive')}
                >
                  🚗 Schedule Test Drive
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contact Modals */}
      {activeModal && (
        <div className="modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="contact-modal" onClick={(e) => e.stopPropagation()}>
            <button 
              className="close-btn"
              onClick={() => setActiveModal(null)}
            >
              ×
            </button>

            {activeModal === 'phone' && (
              <div className="phone-modal">
                <div className="modal-icon">📞</div>
                <h3>Call Us Now</h3>
                <p>Speak directly with our sales team</p>
                <div className="phone-number">+1 (555) 123-4567</div>
                <div className="modal-actions">
                  <button className="btn-primary" onClick={handleCallNow}>
                    Call Now
                  </button>
                  <button className="btn-secondary" onClick={() => setActiveModal(null)}>
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {activeModal === 'email' && (
              <div className="email-modal">
                <div className="modal-icon">✉️</div>
                <h3>Send Us an Email</h3>
                <p>We'll get back to you within 24 hours</p>
                <div className="email-address">sales@carshop.com</div>
                <div className="modal-actions">
                  <button 
                    className="btn-primary"
                    onClick={() => window.open('mailto:sales@carshop.com')}
                  >
                    Open Email
                  </button>
                  <button className="btn-secondary" onClick={() => setActiveModal(null)}>
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {activeModal === 'message' && (
              <div className="message-modal">
                <div className="modal-icon">💬</div>
                <h3>Send Us a Message</h3>
                <p>Fill out the form below and we'll contact you</p>
                <form onSubmit={handleFormSubmit} className="message-form">
                  <div className="form-group">
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Your Phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group">
                    <textarea
                      name="message"
                      placeholder="Your Message"
                      rows="4"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                    ></textarea>
                  </div>
                  <div className="form-actions">
                    <button type="submit" className="btn-primary">
                      Send Message
                    </button>
                    <button 
                      type="button" 
                      className="btn-secondary"
                      onClick={() => setActiveModal(null)}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {activeModal === 'testDrive' && (
              <div className="testdrive-modal">
                <div className="modal-icon">🚗</div>
                <h3>Schedule Test Drive</h3>
                <p>Book your test drive experience</p>
                <form onSubmit={handleFormSubmit} className="testdrive-form">
                  <div className="form-group">
                    <input
                      type="text"
                      name="name"
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <select name="preferredDate" required>
                      <option value="">Preferred Date</option>
                      <option value="today">Today</option>
                      <option value="tomorrow">Tomorrow</option>
                      <option value="weekend">This Weekend</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <select name="preferredTime" required>
                      <option value="">Preferred Time</option>
                      <option value="morning">Morning (9AM-12PM)</option>
                      <option value="afternoon">Afternoon (12PM-5PM)</option>
                      <option value="evening">Evening (5PM-8PM)</option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button type="submit" className="btn-primary">
                      Schedule Test Drive
                    </button>
                    <button 
                      type="button" 
                      className="btn-secondary"
                      onClick={() => setActiveModal(null)}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="models-cta">
        <div className="cta-background"></div>
        <div className="container">
          <div className="cta-content">
            <h2>Can't Find What You're Looking For?</h2>
            <p>Contact our sales team for personalized assistance</p>
            <div className="cta-buttons">
              <button 
                className="btn-primary"
                onClick={() => handleContact('phone')}
              >
                Call Now
              </button>
              <button 
                className="btn-secondary"
                onClick={() => handleContact('message')}
              >
                Send Message
              </button>
              <button 
                className="btn-outline"
                onClick={() => handleContact('testDrive')}
              >
                Book Test Drive
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Models;