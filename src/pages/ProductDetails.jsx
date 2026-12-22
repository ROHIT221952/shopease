
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";

import { addToCart } from "../features/cart/cartSlice";
import { getProductById, getProducts } from "../services/productService";

import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const {
    data: product,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["product", id],
    queryFn: () => getProductById(id),
  });

  const { data: allProducts } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  if (isLoading) {
    return (
      <div className="product-details-loading">Loading product details...</div>
    );
  }

  if (isError || !product) {
    return (
      <div className="product-details-error">
        <h2>Product not found</h2>
        <Link to="/products">Back to Products</Link>
      </div>
    );
  }

  const images = product.images?.length ? product.images : [product.thumbnail];

  const discountPrice =
    product.price - (product.price * product.discountPercentage) / 100;

  const relatedProducts = allProducts?.products
    ?.filter(
      (item) => item.category === product.category && item.id !== product.id,
    )
    .slice(0, 4);

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: product.id,
        title: product.title,
        price: discountPrice,
        originalPrice: product.price,
        thumbnail: product.thumbnail,
        category: product.category,
        brand: product.brand,
        stock: product.stock,
        quantity,
      }),
    );
  };

  return (
    <div className="product-details-page">
      {/* Breadcrumb */}
      <nav className="product-details-breadcrumb">
        <Link to="/">Home</Link>
        <span>›</span>
        <Link to="/products">Products</Link>
        <span>›</span>
        <span>{product.title}</span>
      </nav>

      {/* Product Gallery and Buy Box */}
      <section className="product-details-hero">
        <div className="product-gallery">
          <div className="product-main-image">
            <img src={images[selectedImage]} alt={product.title} />
          </div>

          <div className="product-thumbnails">
            {images.map((image, index) => (
              <button
                key={index}
                type="button"
                className={
                  selectedImage === index
                    ? "product-thumbnail active"
                    : "product-thumbnail"
                }
                onClick={() => setSelectedImage(index)}
                aria-label={`View product image ${index + 1}`}
              >
                <img src={image} alt="" />
              </button>
            ))}
          </div>
        </div>

        <div className="product-buy-box">
          <div className="product-buy-box-header">
            <span className="product-brand">
              {product.brand || product.category}
            </span>

            <span
              className={
                product.stock > 0
                  ? "product-stock in-stock"
                  : "product-stock out-of-stock"
              }
            >
              {product.stock > 0 ? "In Stock" : "Out of Stock"}
            </span>
          </div>

          <h1>{product.title}</h1>

          <div className="product-rating">
            <span className="rating-stars">★</span>
            <span>{product.rating}</span>
            <span className="rating-label">Product Rating</span>
          </div>

          <div className="product-detail-price">
            <span className="product-current-price">
              ${discountPrice.toFixed(2)}
            </span>

            {product.discountPercentage > 0 && (
              <>
                <span className="product-original-price">
                  ${product.price.toFixed(2)}
                </span>

                <span className="product-discount">
                  Save {Math.round(product.discountPercentage)}%
                </span>
              </>
            )}
          </div>

          <div className="product-detail-category">
            Category: <span>{product.category}</span>
          </div>

          <div className="product-detail-description">
            {product.description}
          </div>

          <div className="product-quantity">
            <span>Quantity</span>

            <div className="quantity-control">
              <button
                type="button"
                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                aria-label="Decrease quantity"
              >
                −
              </button>

              <span>{quantity}</span>

              <button
                type="button"
                onClick={() =>
                  setQuantity((value) => Math.min(product.stock, value + 1))
                }
                disabled={quantity >= product.stock}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          <button
            type="button"
            className="product-add-to-cart"
            disabled={product.stock <= 0}
            onClick={handleAddToCart}
          >
            {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
          </button>

          <div className="product-delivery-info">
            <div>
              <span>✓</span>
              <div>
                <strong>Delivery Information</strong>
                <p>Shipping details will be available at checkout.</p>
              </div>
            </div>

            <div>
              <span>✓</span>
              <div>
                <strong>Product Availability</strong>
                <p>{product.stock} units available in stock.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Description */}
      <section className="product-description-section">
        <div className="product-description-content">
          <h2>Product Description</h2>
          <p>{product.description}</p>

          <ul>
            <li>Brand: {product.brand || "Not specified"}</li>
            <li>Category: {product.category}</li>
            <li>Rating: {product.rating} / 5</li>
            <li>Stock: {product.stock} units</li>
          </ul>
        </div>

        <div className="product-specifications">
          <h3>Product Specifications</h3>

          <div>
            <span>Product ID</span>
            <span>{product.id}</span>
          </div>

          <div>
            <span>Brand</span>
            <span>{product.brand || "Not specified"}</span>
          </div>

          <div>
            <span>Category</span>
            <span>{product.category}</span>
          </div>

          <div>
            <span>Availability</span>
            <span>{product.stock > 0 ? "In Stock" : "Out of Stock"}</span>
          </div>

          <div>
            <span>Rating</span>
            <span>{product.rating} / 5</span>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts?.length > 0 && (
        <section className="related-products-section">
          <h2>Pairs Well With</h2>

          <div className="related-products-grid">
            {relatedProducts.map((item) => (
              <Link
                to={`/products/${item.id}`}
                className="related-product-card"
                key={item.id}
              >
                <div className="related-product-image">
                  <img src={item.thumbnail} alt={item.title} />
                </div>

                <div className="related-product-info">
                  <h3>{item.title}</h3>
                  <span>${item.price.toFixed(2)}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default ProductDetails;
