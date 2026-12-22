import './Footer.css'

function Footer() {
  return (
    <footer className="site-footer">

      <div className="footer-container">

        {/* Brand Column */}
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="footer-logo-icon">
              <span className="material-symbols-outlined" aria-hidden="true">
                storefront
              </span>
            </span>

            <span className="footer-logo-text">ShopEase</span>
          </div>

          <p>
            A modern retail destination bringing together thoughtfully
            crafted electronics, apparel, beauty, home goods, and accessories.
          </p>
        </div>

        {/* Shop Links */}
        <div className="footer-column">
          <h3>Shop</h3>
          <ul>
            <li><a href="/products">Electronics</a></li>
            <li><a href="/products">Fashion</a></li>
            <li><a href="/products">Beauty</a></li>
            <li><a href="/products">Home &amp; Living</a></li>
            <li><a href="/products">Accessories</a></li>
          </ul>
        </div>

        {/* Customer Care */}
        <div className="footer-column">
          <h3>Customer Care</h3>
          <ul>
            <li><a href="/orders">Shipping &amp; Delivery</a></li>
            <li><a href="/orders">30-Day Returns</a></li>
            <li><a href="/contact">Warranty &amp; Repairs</a></li>
            <li><a href="/contact">Contact Us</a></li>
          </ul>
        </div>

        {/* Company */}
        <div className="footer-column">
          <h3>Company</h3>
          <ul>
            <li><a href="/about">About ShopEase</a></li>
            <li><a href="/about">Sustainability</a></li>
            <li><a href="/login">Member Sign In</a></li>
            <li><a href="/not-found">Archive (404 Demo)</a></li>
          </ul>
        </div>

      </div>

      {/* Footer Bottom Bar */}
      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p>© 2026 ShopEase Retail Inc. All rights reserved.</p>

          <div>
            <span>USD $</span>
            <span>256-bit Encrypted Checkout</span>
          </div>
        </div>
      </div>

    </footer>
  )
}

export default Footer