import React, { useState, useEffect } from "react";
import "../styles/about.css";
function About() {
  const [activeTeam, setActiveTeam] = useState("management");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const managementTeam = [
    {
      name: "Sarah Johnson",
      position: "General Manager",
      experience: "15 years",
      specialty: "Operations & Strategy",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
      quote: "Building lasting relationships with our customers is what drives us forward.",
      achievements: ["Employee of the Year 2022", "Operations Excellence Award", "15+ Years Service"],
      email: "sarah@carshop.com",
      phone: "+1 (555) 010-2020"
    },
    {
      name: "Michael Chen",
      position: "Sales Director",
      experience: "12 years",
      specialty: "Sales & Business Development",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
      quote: "Every car sale is the beginning of a new customer journey.",
      achievements: ["Top Sales Director 2023", "Business Growth Leader", "Customer Satisfaction Award"],
      email: "michael@carshop.com",
      phone: "+1 (555) 010-2021"
    },
    {
      name: "Emily Rodriguez",
      position: "Finance Manager",
      experience: "10 years",
      specialty: "Financing & Insurance",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
      quote: "Making car ownership accessible through flexible financial solutions.",
      achievements: ["Finance Expert Certified", "Best Loan Rates 2023", "10+ Years Service"],
      email: "emily@carshop.com",
      phone: "+1 (555) 010-2022"
    }
  ];

  const salesTeam = [
    {
      name: "David Wilson",
      position: "Senior Sales Consultant",
      years: "8 years",
      specialty: "Luxury Vehicles",
      achievements: "Top Sales 2023",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
      sales: "250+ cars sold",
      rating: 4.9,
      quote: "Helping clients find their perfect luxury vehicle is my passion."
    },
    {
      name: "Jessica Brown",
      position: "Sales Consultant",
      years: "5 years",
      specialty: "Family Vehicles",
      achievements: "Customer Choice Award",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
      sales: "180+ cars sold",
      rating: 4.8,
      quote: "Finding the perfect family car that meets all your needs is what I do best."
    },
    {
      name: "Robert Taylor",
      position: "Sales Consultant",
      years: "6 years",
      specialty: "Sports & Performance",
      achievements: "Rising Star 2023",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
      sales: "200+ cars sold",
      rating: 4.9,
      quote: "Performance vehicles aren't just cars - they're dreams on wheels."
    },
    {
      name: "Amanda Lee",
      position: "Sales Consultant",
      years: "4 years",
      specialty: "Electric Vehicles",
      achievements: "EV Specialist Certified",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
      sales: "150+ cars sold",
      rating: 4.7,
      quote: "The future is electric, and I'm here to guide you through the transition."
    }
  ];

  const supportStaff = [
    {
      name: "James Martinez",
      position: "Service Manager",
      department: "Service & Maintenance",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
      specialty: "Technical Diagnostics",
      experience: "9 years",
      quote: "Your vehicle's health is our top priority."
    },
    {
      name: "Lisa Thompson",
      position: "Customer Relations",
      department: "Client Services",
      image: "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
      specialty: "Customer Satisfaction",
      experience: "7 years",
      quote: "Making every customer feel valued and heard."
    },
    {
      name: "Kevin Davis",
      position: "Parts Manager",
      department: "Inventory & Parts",
      image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
      specialty: "Parts Logistics",
      experience: "11 years",
      quote: "Genuine parts for genuine performance."
    },
    {
      name: "Michelle Garcia",
      position: "Detail Supervisor",
      department: "Vehicle Preparation",
      image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
      specialty: "Premium Detailing",
      experience: "6 years",
      quote: "Transforming cars into showroom masterpieces."
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span
        key={index}
        className={`star ${index < rating ? "filled" : ""}`}
      >
        {index < Math.floor(rating) ? "★" : "☆"}
      </span>
    ));
  };

  return (
    <div className={`about-page ${isVisible ? "visible" : ""}`}>
      {/* Hero Section */}
      <section className="about-hero">
        <div className="hero-background">
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <h1 className="hero-title">
            About <span className="highlight">Car Shop</span>
          </h1>
          <p className="hero-subtitle">
            Driving Excellence in Automotive Retail Since 2012
          </p>
          <div className="hero-stats">
            <div className="stat-card">
              <div className="stat-number">10+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">15,000+</div>
              <div className="stat-label">Happy Customers</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">50+</div>
              <div className="stat-label">Brands Available</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">4.9/5</div>
              <div className="stat-label">Customer Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="mission-section">
        <div className="container">
          <div className="mission-grid">
            <div className="mission-card">
              <div className="mission-icon">🎯</div>
              <h2>Our Mission</h2>
              <p>
                To revolutionize car buying by providing transparent pricing, exceptional service, 
                and a seamless experience from browsing to driving away. We believe everyone deserves 
                to find their perfect vehicle with confidence and peace of mind.
              </p>
            </div>
            <div className="mission-card">
              <div className="mission-icon">🌟</div>
              <h2>Our Vision</h2>
              <p>
                To be the most trusted and innovative automotive retailer, setting new standards 
                for customer experience and transforming how people discover and purchase their vehicles.
              </p>
            </div>
          </div>

          <div className="values-section">
            <h2 className="section-title">Our Values</h2>
            <div className="values-grid">
              <div className="value-card">
                <div className="value-icon">💎</div>
                <h3>Integrity</h3>
                <p>Honest pricing and transparent processes in everything we do.</p>
              </div>
              <div className="value-card">
                <div className="value-icon">⚡</div>
                <h3>Excellence</h3>
                <p>Unmatched quality in vehicles, service, and customer care.</p>
              </div>
              <div className="value-card">
                <div className="value-icon">🚀</div>
                <h3>Innovation</h3>
                <p>Embracing technology for better, smarter customer experiences.</p>
              </div>
              <div className="value-card">
                <div className="value-icon">🤝</div>
                <h3>Community</h3>
                <p>Building lasting relationships and supporting our local community.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Navigation */}
      <section className="team-navigation">
        <div className="container">
          <h2 className="section-title">Meet Our Team</h2>
          <div className="team-tabs">
            <button 
              className={`tab-btn ${activeTeam === "management" ? "active" : ""}`}
              onClick={() => setActiveTeam("management")}
            >
              Leadership
            </button>
            <button 
              className={`tab-btn ${activeTeam === "sales" ? "active" : ""}`}
              onClick={() => setActiveTeam("sales")}
            >
              Sales Team
            </button>
            <button 
              className={`tab-btn ${activeTeam === "support" ? "active" : ""}`}
              onClick={() => setActiveTeam("support")}
            >
              Support Staff
            </button>
          </div>
        </div>
      </section>

      {/* Management Team */}
      {activeTeam === "management" && (
        <section className="team-section management-team">
          <div className="container">
            <div className="team-grid">
              {managementTeam.map((member, index) => (
                <div key={index} className="team-card-3d">
                  <div className="card-inner">
                    <div className="card-front">
                      <div className="member-image">
                        <img src={member.image} alt={member.name} />
                        <div className="image-overlay"></div>
                      </div>
                      <div className="member-info">
                        <h3>{member.name}</h3>
                        <p className="position">{member.position}</p>
                        <p className="experience">{member.experience} experience</p>
                        <p className="specialty">{member.specialty}</p>
                      </div>
                      <div className="member-quote">
                        <p>"{member.quote}"</p>
                      </div>
                    </div>
                    <div className="card-back">
                      <h3>Contact {member.name}</h3>
                      <div className="contact-info">
                        <p>📧 {member.email}</p>
                        <p>📞 {member.phone}</p>
                      </div>
                      <div className="achievements">
                        <h4>Achievements</h4>
                        {member.achievements.map((achievement, idx) => (
                          <span key={idx} className="achievement-tag">
                            {achievement}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Sales Team */}
      {activeTeam === "sales" && (
        <section className="team-section sales-team">
          <div className="container">
            <div className="sales-grid">
              {salesTeam.map((member, index) => (
                <div key={index} className="sales-card">
                  <div className="sales-card-inner">
                    <div className="member-header">
                      <img src={member.image} alt={member.name} className="sales-image" />
                      <div className="sales-info">
                        <h3>{member.name}</h3>
                        <p className="position">{member.position}</p>
                        <div className="rating">
                          {renderStars(member.rating)}
                          <span className="rating-text">({member.rating})</span>
                        </div>
                      </div>
                    </div>
                    <div className="member-stats">
                      <div className="stat">
                        <span className="stat-value">{member.years}</span>
                        <span className="stat-label">Experience</span>
                      </div>
                      <div className="stat">
                        <span className="stat-value">{member.sales}</span>
                        <span className="stat-label">Cars Sold</span>
                      </div>
                    </div>
                    <div className="specialty-section">
                      <span className="specialty-tag">🏷️ {member.specialty}</span>
                      <span className="achievement-badge">{member.achievements}</span>
                    </div>
                    <div className="member-quote">
                      <p>"{member.quote}"</p>
                    </div>
                    <button className="contact-btn">
                      Contact {member.name.split(' ')[0]}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Support Staff */}
      {activeTeam === "support" && (
        <section className="team-section support-team">
          <div className="container">
            <div className="support-grid">
              {supportStaff.map((staff, index) => (
                <div key={index} className="support-card">
                  <div className="support-card-inner">
                    <div className="support-image">
                      <img src={staff.image} alt={staff.name} />
                    </div>
                    <div className="support-info">
                      <h3>{staff.name}</h3>
                      <p className="position">{staff.position}</p>
                      <p className="department">{staff.department}</p>
                      <p className="specialty">Specialty: {staff.specialty}</p>
                      <p className="experience">{staff.experience} Experience</p>
                    </div>
                    <div className="support-quote">
                      <p>"{staff.quote}"</p>
                    </div>
                    <div className="support-actions">
                      <button className="action-btn">Schedule Service</button>
                      <button className="action-btn secondary">Contact</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="about-cta">
        <div className="cta-background"></div>
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Find Your Dream Car?</h2>
            <p>Visit us today and experience the Car Shop difference</p>
            <div className="cta-buttons">
              <button className="btn-primary">Browse Inventory</button>
              <button className="btn-secondary">Schedule Test Drive</button>
              <button className="btn-outline">Contact Our Team</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;