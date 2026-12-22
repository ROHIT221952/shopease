import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { getProducts } from "../../services/productService";
import "./BestSellers.css";

const categoryNames = {
  smartphones: "Electronics",
  laptops: "Electronics",
  tablets: "Electronics",
  beauty: "Beauty",
  fragrances: "Beauty",
  "skin-care": "Beauty",
  furniture: "Home & Living",
  "home-decoration": "Home & Living",
  "kitchen-accessories": "Home & Living",
  "mens-shirts": "Fashion",
  "mens-shoes": "Fashion",
  "mens-watches": "Fashion",
  "womens-dresses": "Fashion",
  "womens-shoes": "Fashion",
  "womens-watches": "Fashion",
  tops: "Fashion",
  "womens-bags": "Accessories",
  "womens-jewellery": "Accessories",
  sunglasses: "Accessories",
  "sports-accessories": "Accessories",
};

function formatPrice(price) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
}

function BestSellers() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["bestSellerProducts"],
    queryFn: getProducts,
  });

  const bestSellerProducts = [...(data?.products ?? [])]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  return (
    <section className="best-sellers">
      <div className="best-sellers__header">
        <div>
          <p className="best-sellers__eyebrow">THE EDIT</p>
          <h2 className="best-sellers__title">Best Sellers</h2>
        </div>

        <Link to="/products" className="best-sellers__view-all">
          View All Products
        </Link>
      </div>

      {isLoading && (
        <p className="best-sellers__status">Loading best sellers...</p>
      )}

      {isError && (
        <p className="best-sellers__status">
          Unable to load best sellers. Please try again.
        </p>
      )}

      {!isLoading && !isError && (
        <div className="best-sellers__grid">
          {bestSellerProducts.map((product) => (
            <Link
              to={`/products/${product.id}`}
              className="best-seller-card"
              key={product.id}
            >
              <div className="best-seller-card__image">
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  loading="lazy"
                />
              </div>

              <div className="best-seller-card__content">
                <p className="best-seller-card__category">
                  {categoryNames[product.category] || "Collection"}
                </p>

                <h3 className="best-seller-card__name">{product.title}</h3>

                <p className="best-seller-card__price">
                  {formatPrice(product.price)}
                </p>

                <p className="best-seller-card__rating">
                  ★ {product.rating.toFixed(1)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

export default BestSellers;
