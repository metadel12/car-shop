import "../styles/footer.css"
import { Link } from "react-router-dom"

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* About Section */}
        <div className="footer-section">
          <h3>About CarShop</h3>
          <p>Your trusted destination for premium vehicles and exceptional customer service. We offer a wide selection of cars to meet your needs.</p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/models">Our Models</Link></li>
            <li><Link to="/testimonials">Testimonials</Link></li>
            <li><Link to="/add-car">Add Car</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>📞 Phone: +251923956310</p>
          <p>📧 Email: info@carshop.com</p>
          <p>📍 Address:  Ethiopia, Adiss Abeba, Bole</p>
        </div>

        {/* Social Media */}
        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="social-links">
            <a href="#" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href="#" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="#" target="_blank" rel="noopener noreferrer">Twitter</a>
            <a href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2025 CarShop. All rights reserved.</p>
        <div className="footer-policies">
          <a href="#">Privacy Policy</a>
          <span>|</span>
          <a href="#">Terms of Service</a>
          <span>|</span>
          <a href="#">Sitemap</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
