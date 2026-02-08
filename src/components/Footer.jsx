import "../styles/footer.css"

function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} CarShop. All rights reserved.</p>
      <div className="footer-links">
        <a href="#">Facebook</a>
        <a href="#">Instagram</a>
        <a href="#">Twitter</a>
      </div>
    </footer>
  )
}

export default Footer
