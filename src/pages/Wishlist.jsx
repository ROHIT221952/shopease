import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import { removeFromWishlist } from "../features/wishlist/wishlistSlice";
import { addToCart } from "../features/cart/cartSlice";

import "./Wishlist.css";

function Wishlist() {
  const dispatch = useDispatch();

  const wishlistItems = useSelector((state) => state.wishlist.items);

  const [addedProducts, setAddedProducts] = useState([]);

  function handleRemove(id) {
    dispatch(removeFromWishlist(id));
  }

  function handleAddToCart(product) {
    dispatch(
      addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        originalPrice: product.price,
        thumbnail: product.thumbnail,
        category: product.category,
        brand: product.brand,
        stock: product.stock,
        quantity: 1,
      }),
    );

    setAddedProducts((current) =>
      current.includes(product.id) ? current : [...current, product.id],
    );

    setTimeout(() => {
      setAddedProducts((current) => current.filter((id) => id !== product.id));
    }, 1200);
  }

  return (
    <section className="wishlist-page">
      <div className="wishlist-breadcrumb">
        <Link to="/">Home</Link>
        <span>›</span>
        <span>Wishlist</span>
      </div>

      <div className="wishlist-header">
        <div>
          <span className="wishlist-eyebrow">YOUR COLLECTION</span>
          <h1>My Wishlist</h1>
          <p>Your saved favourites, all in one place.</p>
        </div>

        <span className="wishlist-count">
          {wishlistItems.length} {wishlistItems.length === 1 ? "Item" : "Items"}
        </span>
      </div>

      {wishlistItems.length === 0 ? (
        <div className="wishlist-empty">
          <div className="wishlist-empty-icon">♡</div>
          <h2>Your wishlist is empty</h2>
          <p>
            Save your favourite products here and come back to them anytime.
          </p>
          <Link to="/products" className="wishlist-shop-button">
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlistItems.map((product) => {
            const isAdded = addedProducts.includes(product.id);

            return (
              <article className="wishlist-card" key={product.id}>
                <div className="wishlist-card-image">
                  <Link to={`/products/${product.id}`}>
                    <img src={product.thumbnail} alt={product.title} />
                  </Link>

                  <button
                    type="button"
                    className="wishlist-remove"
                    aria-label={`Remove ${product.title} from wishlist`}
                    onClick={() => handleRemove(product.id)}
                  >
                    ♥
                  </button>
                </div>

                <div className="wishlist-card-details">
                  <span className="wishlist-category">
                    {product.category || "Product"}
                  </span>

                  <h2>
                    <Link to={`/products/${product.id}`}>{product.title}</Link>
                  </h2>

                  {product.rating && (
                    <span className="wishlist-rating">★ {product.rating}</span>
                  )}

                  <div className="wishlist-card-bottom">
                    <span className="wishlist-price">
                      ${product.price.toFixed(2)}
                    </span>

                    <div className="wishlist-card-actions">
                      <button
                        type="button"
                        className="wishlist-remove-button"
                        onClick={() => handleRemove(product.id)}
                      >
                        Remove
                      </button>

                      <button
                        type="button"
                        className="wishlist-add-button"
                        onClick={() => handleAddToCart(product)}
                      >
                        {isAdded ? "Added to Bag" : "Add to Bag"}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default Wishlist;
