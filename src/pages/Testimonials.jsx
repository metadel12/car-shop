import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/pages.css";
import "../styles/testimonial.css";

// Import profile images (you'll need to add these images to your project)
// For now, using placeholder images from a service
const testimonials = [
  { 
    id: 1, 
    name: "Alice Johnson", 
    role: "Happy Customer", 
    message: "I bought my dream car here, and it was super easy! The entire process was seamless from start to finish. The team went above and beyond to help me find the perfect vehicle.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80",
    purchase: "2023 BMW X5"
  },
  { 
    id: 2, 
    name: "Mark Lee", 
    role: "Business Owner", 
    message: "Great deals and friendly service. Highly recommend! I've purchased 3 company vehicles from them and each experience has been exceptional. Their fleet management program is outstanding.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80",
    purchase: "2024 Mercedes Sprinter"
  },
  { 
    id: 3, 
    name: "Sophia Davis", 
    role: "Car Enthusiast", 
    message: "Fantastic collection of cars. Love it! As someone who appreciates fine automobiles, I was blown away by their inventory and the knowledgeable staff who understood my passion.",
    rating: 4,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80",
    purchase: "2023 Porsche 911"
  },
  { 
    id: 4, 
    name: "Robert Chen", 
    role: "First-time Buyer", 
    message: "They made my first car buying experience stress-free! The financing team helped me get approved with great terms, and my sales consultant was patient with all my questions.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80",
    purchase: "2024 Honda Civic"
  },
  { 
    id: 5, 
    name: "Emma Wilson", 
    role: "Luxury Car Buyer", 
    message: "Exceptional service for luxury vehicles. The attention to detail and personalized approach made me feel valued throughout the entire process.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80",
    purchase: "2024 Range Rover"
  },
  { 
    id: 6, 
    name: "James Rodriguez", 
    role: "Family Car Shopper", 
    message: "Found the perfect family SUV with all the safety features we needed. The test drive experience was thorough, and they accommodated our busy schedule perfectly.",
    rating: 4,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80",
    purchase: "2024 Toyota Highlander"
  }
];

function Testimonials() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const navigate = useNavigate();

  // Auto-rotate testimonials
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const handleDotClick = (index) => {
    setActiveTestimonial(index);
    setIsAutoPlaying(false);
  };

  const handleNext = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const handlePrev = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span
        key={index}
        className={`star ${index < rating ? "filled" : ""}`}
      >
        {index < rating ? "★" : "☆"}
      </span>
    ));
  };

  return (
    <div className="testimonials-page">
      <div className="testimonials-hero">
        <div className="hero-content">
          <h1 className="hero-title">What Our Customers Say</h1>
          <p className="hero-subtitle">
            Don't just take our word for it - hear from our satisfied customers
          </p>
          <div className="stats-container">
            <div className="stat">
              <div className="stat-number">4.9/5</div>
              <div className="stat-label">Average Rating</div>
            </div>
            <div className="stat">
              <div className="stat-number">2,500+</div>
              <div className="stat-label">Happy Customers</div>
            </div>
            <div className="stat">
              <div className="stat-number">98%</div>
              <div className="stat-label">Would Recommend</div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Testimonial Carousel */}
      <section className="featured-testimonials">
        <div className="carousel-container">
          <button className="carousel-btn prev" onClick={handlePrev}>
            ‹
          </button>
          
          <div className="carousel-track">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`testimonial-slide ${
                  index === activeTestimonial ? "active" : ""
                } ${index === (activeTestimonial - 1 + testimonials.length) % testimonials.length ? "prev" : ""} ${
                  index === (activeTestimonial + 1) % testimonials.length ? "next" : ""
                }`}
              >
                <div className="testimonial-3d-card">
                  <div className="card-front">
                    <div className="testimonial-header">
                      <div className="customer-image">
                        <img src={testimonial.image} alt={testimonial.name} />
                        <div className="image-border"></div>
                      </div>
                      <div className="customer-info">
                        <h3 className="customer-name">{testimonial.name}</h3>
                        <p className="customer-role">{testimonial.role}</p>
                        <div className="rating">
                          {renderStars(testimonial.rating)}
                        </div>
                      </div>
                    </div>
                    <div className="testimonial-body">
                      <p className="testimonial-message">"{testimonial.message}"</p>
                    </div>
                    <div className="testimonial-footer">
                      <div className="purchased-vehicle">
                        <span className="vehicle-label">Purchased:</span>
                        <span className="vehicle-model">{testimonial.purchase}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="carousel-btn next" onClick={handleNext}>
            ›
          </button>
        </div>

        <div className="carousel-dots">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === activeTestimonial ? "active" : ""}`}
              onClick={() => handleDotClick(index)}
            />
          ))}
        </div>
      </section>

      {/* All Testimonials Grid */}
      <section className="all-testimonials">
        <h2 className="section-title">More Customer Stories</h2>
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-grid-card">
              <div className="grid-card-inner">
                <div className="grid-card-header">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="grid-customer-image"
                  />
                  <div className="grid-customer-info">
                    <h4>{testimonial.name}</h4>
                    <p>{testimonial.role}</p>
                  </div>
                </div>
                <div className="grid-rating">
                  {renderStars(testimonial.rating)}
                </div>
                <p className="grid-message">"{testimonial.message}"</p>
                <div className="grid-vehicle">
                  <span>🚗 {testimonial.purchase}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="testimonials-cta">
        <div className="cta-content">
          <h2>Ready to Share Your Story?</h2>
          <p>Join our growing family of satisfied customers</p>
          <div className="cta-buttons">
            <button className="btn-primary" onClick={() => navigate("/models")}>Browse Inventory</button>
            <button className="btn-secondary" onClick={() => window.location.href = "mailto:info@carshop.com"}>Write a Review</button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Testimonials;