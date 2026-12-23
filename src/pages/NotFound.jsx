import { Link } from "react-router-dom";
import "./NotFound.css";

function NotFound() {
  return (
    <section className="not-found-page">
      <div className="not-found-content">
        <span className="not-found-label">PAGE NOT FOUND</span>

        <h1>
          404<span>.</span>
        </h1>

        <h2>Looks like you're lost.</h2>

        <p>
          The page you're looking for doesn't exist or may have been moved.
          Let's get you back to something beautiful.
        </p>

        <div className="not-found-actions">
          <Link to="/" className="not-found-home-btn">
            Back to Home
          </Link>

          <Link to="/products" className="not-found-shop-btn">
            Continue Shopping <span>→</span>
          </Link>
        </div>
      </div>

      <div className="not-found-decoration">
        <span>404</span>
      </div>
    </section>
  );
}

export default NotFound;
