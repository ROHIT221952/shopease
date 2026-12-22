import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { getProducts } from "../../services/productService";
import "./HeroSection.css";

function HeroSection() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["homeProducts"],
    queryFn: getProducts,
  });

  // Featured product API se select karna
  const featuredProduct =
    data?.products?.find((product) => product.category === "smartphones") ||
    data?.products?.[0];

  // Price ko USD currency format mein display karna
  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price);
  };

  return (
    <section className="hero-section" aria-label="Winter Edit Hero">
      <div className="hero-banner">
        <picture className="hero-picture">
          <img
            src="/images/hero-banner.jpeg"
            alt="Curated Winter Living Collection"
            className="hero-image"
          />
        </picture>

        <div className="hero-overlay"></div>

        <div className="hero-content">
          <div className="hero-main-content">
            <span className="hero-badge">
              <span className="desktop-badge-text">
                New Season · Up to 30% Off
              </span>
              <span className="mobile-badge-text">New Season</span>
            </span>

            <h1>Curated for Everyday Living</h1>

            <p className="desktop-hero-description">
              Thoughtfully designed electronics, natural-fiber apparel,
              botanical skincare, and tactile home objects crafted for daily
              rituals.
            </p>

            <p className="mobile-hero-description">
              Acoustic audio, merino essentials, and tactile home objects.
            </p>

            <div className="hero-actions">
              <Link to="/products" className="hero-button">
                Shop Winter Edit
                <span className="material-symbols-outlined" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>

              <a href="#categories" className="hero-secondary-button">
                Explore Categories
              </a>
            </div>
          </div>

          <div className="hero-featured-card">
            <span>Featured Arrival</span>

            {isLoading && <p>Loading product...</p>}

            {isError && <p>Unable to load product.</p>}

            {featuredProduct && (
              <>
                <p>{featuredProduct.title}</p>

                <div className="hero-featured-details">
                  <strong>{formatPrice(featuredProduct.price)}</strong>

                  <Link to={`/products/${featuredProduct.id}`}>View Item</Link>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
