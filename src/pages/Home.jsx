import { useEffect, useState } from "react";
import axios from "axios";
import { ReactTyped } from "react-typed";
import { motion} from "framer-motion";
import "../styles/home.css";

function Home() {
  const [cars, setCars] = useState([]);
  const [featuredCars, setFeaturedCars] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("all");

  // Fetch cars from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const [carsRes, featuredRes] = await Promise.all([
          axios.get("http://localhost:5000/api/cars"),
          axios.get("http://localhost:5000/api/cars/featured")
        ]);
        
        setCars(carsRes.data);
        setFeaturedCars(featuredRes.data || carsRes.data.slice(0, 3));
      } catch (err) {
        console.error(err);
        // Fallback data with real car images
        setFeaturedCars([
          {
            _id: 1,
            name: "Porsche 911 Turbo",
            model: "Sports Car",
            year: 2024,
            price: 185000,
            image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
            category: "sports",
            features: ["AWD", "580 HP", "0-60 in 2.6s"],
            description: "The epitome of sports car excellence"
          },
          {
            _id: 2,
            name: "Range Rover Autobiography",
            model: "Luxury SUV",
            year: 2024,
            price: 145000,
            image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
            category: "suv",
            features: ["Luxury Interior", "Off-road Capable", "Advanced Tech"],
            description: "Ultimate luxury meets rugged capability"
          },
          {
            _id: 3,
            name: "Audi e-tron GT",
            model: "Electric Sports",
            year: 2024,
            price: 112000,
            image: "https://images.unsplash.com/photo-1621135802920-133df287f89c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
            category: "electric",
            features: ["All Electric", "637 HP", "Fast Charging"],
            description: "Electric performance redefined"
          }
        ]);
        
        setCars([
          {
            _id: 1,
            name: "Porsche 911 Turbo",
            model: "Sports Car",
            year: 2024,
            price: 185000,
            image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
            category: "sports"
          },
          {
            _id: 2,
            name: "Range Rover Autobiography",
            model: "Luxury SUV",
            year: 2024,
            price: 145000,
            image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
            category: "suv"
          },
          {
            _id: 3,
            name: "Audi e-tron GT",
            model: "Electric Sports",
            year: 2024,
            price: 112000,
            image: "https://images.unsplash.com/photo-1621135802920-133df287f89c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
            category: "electric"
          },
          {
            _id: 4,
            name: "BMW M8 Competition",
            model: "Grand Tourer",
            year: 2024,
            price: 135000,
            image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
            category: "luxury"
          },
          {
            _id: 5,
            name: "Mercedes-Benz S-Class",
            model: "Luxury Sedan",
            year: 2024,
            price: 118000,
            image: "https://images.unsplash.com/photo-1563720223485-8d84e6c1732a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
            category: "luxury"
          },
          {
            _id: 6,
            name: "Lamborghini Huracan",
            model: "Super Car",
            year: 2024,
            price: 265000,
            image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
            category: "sports"
          }
        ]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredCars = activeCategory === "all" 
    ? cars 
    : cars.filter(car => car.category === activeCategory);

  const categories = [
    { id: "all", name: "All Cars", icon: "🚗" },
    { id: "sports", name: "Sports", icon: "🏎️" },
    { id: "suv", name: "SUV", icon: "🚙" },
    { id: "luxury", name: "Luxury", icon: "💎" },
    { id: "electric", name: "Electric", icon: "⚡" }
  ];

  return (
    <div className="home-page">
      {/* 3D Hero Section */}
      <section className="hero-3d">
        <div className="hero-background">
          <div className="floating-cars">
            <motion.div 
              className="floating-car car-1"
              animate={{
                y: [0, -20, 0],
                rotateY: [0, 5, 0]
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <img 
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" 
                alt="Porsche 911" 
              />
            </motion.div>
            <motion.div 
              className="floating-car car-2"
              animate={{
                y: [0, 15, 0],
                rotateY: [0, -5, 0]
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
            >
              <img 
                src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" 
                alt="Range Rover" 
              />
            </motion.div>
            <motion.div 
              className="floating-car car-3"
              animate={{
                y: [0, -25, 0],
                rotateY: [0, 8, 0]
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2
              }}
            >
              <img 
                src="https://images.unsplash.com/photo-1621135802920-133df287f89c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" 
                alt="Audi e-tron" 
              />
            </motion.div>
          </div>
          <div className="hero-overlay"></div>
        </div>
        
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="hero-text"
          >
            <h1 className="hero-title">
              Welcome to{" "}
              <span className="brand-gradient">Elite Auto Dealers</span>
            </h1>
            
            <div className="typed-container">
              <ReactTyped
                strings={[
                  "Find Your Dream Car Today",
                  "Luxury, Speed, and Style",
                  "Premium Automotive Excellence",
                  "Where Dreams Drive Reality"
                ]}
                typeSpeed={50}
                backSpeed={30}
                backDelay={2000}
                loop
                className="typed-text"
              />
            </div>

            <p className="hero-description">
              Experience the pinnacle of automotive excellence with our curated collection 
              of the world's most prestigious vehicles. From hypercars to luxury SUVs, 
              discover your perfect match.
            </p>

            <div className="hero-stats">
              <div className="stat">
                <div className="stat-number">500+</div>
                <div className="stat-label">Premium Vehicles</div>
              </div>
              <div className="stat">
                <div className="stat-number">98%</div>
                <div className="stat-label">Customer Satisfaction</div>
              </div>
              <div className="stat">
                <div className="stat-number">25+</div>
                <div className="stat-label">Brands Available</div>
              </div>
            </div>

            <div className="hero-actions">
              <motion.button 
                className="btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Explore Inventory
              </motion.button>
              <motion.button 
                className="btn-secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Book Test Drive
              </motion.button>
            </div>
          </motion.div>
        </div>

        <div className="scroll-indicator">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="scroll-arrow"
          >
            ↓
          </motion.div>
          <span>Scroll to Explore</span>
        </div>
      </section>

      {/* Featured Cars Section */}
      <section className="featured-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="section-header"
          >
            <h2 className="section-title">Featured Masterpieces</h2>
            <p className="section-subtitle">
              Hand-picked excellence from our premium collection
            </p>
          </motion.div>

          <div className="featured-grid">
            {featuredCars.map((car, index) => (
              <motion.div
                key={car._id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="featured-card"
              >
                <div className="card-3d">
                  <div className="card-front">
                    <div className="card-image">
                      <img src={car.image} alt={car.name} />
                      <div className="card-overlay">
                        <span className="featured-badge">Featured</span>
                      </div>
                    </div>
                    <div className="card-content">
                      <h3 className="car-name">{car.name}</h3>
                      <p className="car-model">{car.model}</p>
                      <div className="car-features">
                        {car.features?.map((feature, idx) => (
                          <span key={idx} className="feature-tag">
                            {feature}
                          </span>
                        ))}
                      </div>
                      <div className="price-section">
                        <span className="price">
                          ${car.price.toLocaleString()}
                        </span>
                      </div>
                      <p className="car-description">{car.description}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="section-header"
          >
            <h2 className="section-title">Browse by Category</h2>
            <p className="section-subtitle">
              Find your perfect vehicle type
            </p>
          </motion.div>

          <div className="categories-grid">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`category-card ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                <div className="category-icon">{category.icon}</div>
                <h3 className="category-name">{category.name}</h3>
                <div className="category-count">
                  {category.id === 'all' ? cars.length : 
                   cars.filter(car => car.category === category.id).length} vehicles
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* All Cars Section */}
      <section className="cars-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="section-header"
          >
            <h2 className="section-title">Available Cars</h2>
            <p className="section-subtitle">
              Discover our complete collection of premium vehicles
            </p>
          </motion.div>

          {isLoading ? (
            <div className="loading-container">
              <div className="loading-spinner"></div>
              <p>Loading premium vehicles...</p>
            </div>
          ) : (
            <>
              <div className="cars-grid">
                {filteredCars.map((car, index) => (
                  <motion.div
                    key={car._id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="car-card"
                  >
                    <div className="card-3d-hover">
                      <div className="card-image">
                        <img src={car.image} alt={car.name} />
                        <div className="card-badge">{car.year}</div>
                      </div>
                      <div className="card-content">
                        <div className="card-header">
                          <h3 className="car-name">{car.name}</h3>
                          <span className="car-category">{car.category}</span>
                        </div>
                        <p className="car-model">{car.model}</p>
                        <div className="price-section">
                          <span className="price">
                            ${car.price.toLocaleString()}
                          </span>
                          <span className="finance">or $1,299/mo</span>
                        </div>
                        <div className="card-actions">
                          <button className="btn-view">View Details</button>
                          <button className="btn-test-drive">Test Drive</button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {filteredCars.length === 0 && (
                <div className="no-cars">
                  <h3>No vehicles found in this category</h3>
                  <p>Please try another category or check back later</p>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-background"></div>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="cta-content"
          >
            <h2 className="cta-title">Ready to Drive Your Dream?</h2>
            <p className="cta-description">
              Visit our showroom today and experience luxury automotive like never before. 
              Your dream car is waiting.
            </p>
            <div className="cta-actions">
              <motion.button 
                className="btn-cta-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Schedule Visit
              </motion.button>
              <motion.button 
                className="btn-cta-secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Contact Sales
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Home;