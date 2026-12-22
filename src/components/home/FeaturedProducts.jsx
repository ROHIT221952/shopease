import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { addToCart } from "../../features/cart/cartSlice";
import {
  addToWishlist,
  removeFromWishlist,
} from "../../features/wishlist/wishlistSlice";
import { getProducts } from "../../services/productService";

import "./FeaturedProducts.css";

const shopEaseCategoryMap = {
  electronics: ["laptops", "smartphones", "tablets", "mobile-accessories"],
  fashion: [
    "mens-shirts",
    "mens-shoes",
    "mens-watches",
    "womens-dresses",
    "womens-shoes",
    "womens-watches",
    "tops",
  ],
  beauty: ["beauty", "fragrances", "skin-care"],
  "home-living": ["furniture", "home-decoration", "kitchen-accessories"],
  accessories: [
    "womens-bags",
    "womens-jewellery",
    "sunglasses",
    "sports-accessories",
  ],
};

const filters = [
  "All",
  "Electronics",
  "Beauty",
  "Home & Living",
  "Accessories",
];

const categoryNames = {
  electronics: "Electronics",
  fashion: "Fashion",
  beauty: "Beauty",
  "home-living": "Home & Living",
  accessories: "Accessories",
};

const formatPrice = (price) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
};

function FeaturedProducts() {
  const dispatch = useDispatch();

  const [activeFilter, setActiveFilter] = useState("All");
  const [addedProducts, setAddedProducts] = useState([]);

  const wishlistItems = useSelector((state) => state.wishlist.items);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["featuredProducts"],
    queryFn: getProducts,
  });

  const allProducts = data?.products ?? [];

  const featuredProducts = Object.entries(shopEaseCategoryMap)
    .filter(([slug]) => slug !== "fashion")
    .map(([slug, apiCategories]) => {
      const product = allProducts.find((item) =>
        apiCategories.includes(item.category),
      );

      if (!product) return null;

      return {
        ...product,
        name: product.title,
        displayCategory: categoryNames[slug],
        description: product.description,
        displayPrice: formatPrice(product.price),
        rating: product.rating?.toFixed(1) ?? "0.0",
        reviews: product.reviews?.length ?? 0,
        badge: product.rating >= 4.8 ? "Top Rated" : "",
        image: product.thumbnail || product.images?.[0],
      };
    })
    .filter(Boolean);

  const filteredProducts =
    activeFilter === "All"
      ? featuredProducts
      : featuredProducts.filter(
          (product) => product.displayCategory === activeFilter,
        );

  // Redux Wishlist handle karna
  function handleWishlist(product) {
    const isAlreadyWishlisted = wishlistItems.some(
      (item) => item.id === product.id,
    );

    if (isAlreadyWishlisted) {
      dispatch(removeFromWishlist(product.id));
    } else {
      dispatch(
        addToWishlist({
          id: product.id,
          title: product.title,
          price: product.price,
          thumbnail: product.thumbnail || product.images?.[0],
          category: product.category,
          brand: product.brand,
          stock: product.stock,
          rating: product.rating,
        }),
      );
    }
  }

  // Redux ke through Add to Bag handle karna
  function handleAddToBag(product) {
    dispatch(
      addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        originalPrice: product.price,
        thumbnail: product.thumbnail || product.images?.[0],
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
    <section className="featured-products" id="featured">
      <div className="featured-products__header">
        <h2 className="featured-products__title">
          <span className="desktop-featured-title">Featured Products</span>
          <span className="mobile-featured-title">Featured Arrivals</span>
        </h2>

        <div className="featured-products__filters">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={`featured-products__filter ${
                activeFilter === filter ? "active" : ""
              }`}
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {isLoading && (
        <p className="featured-products__message">
          Loading featured products...
        </p>
      )}

      {isError && (
        <p className="featured-products__message">
          Unable to load featured products. Please try again.
        </p>
      )}

      {!isLoading && !isError && (
        <div className="featured-products__grid">
          {filteredProducts.map((product) => {
            const isWishlisted = wishlistItems.some(
              (item) => item.id === product.id,
            );

            const isAdded = addedProducts.includes(product.id);

            return (
              <article className="featured-product-card" key={product.id}>
                <div className="featured-product-card__image-wrapper">
                  <Link
                    to={`/products/${product.id}`}
                    className="featured-product-card__image-link"
                    aria-label={`View ${product.name}`}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="featured-product-card__image"
                    />
                  </Link>

                  {product.badge && (
                    <span className="featured-product-card__badge">
                      {product.badge}
                    </span>
                  )}

                  <button
                    type="button"
                    className={`featured-product-card__wishlist ${
                      isWishlisted ? "is-active" : ""
                    }`}
                    onClick={() => handleWishlist(product)}
                    aria-label={
                      isWishlisted ? "Remove from wishlist" : "Add to wishlist"
                    }
                    aria-pressed={isWishlisted}
                  >
                    <span aria-hidden="true">{isWishlisted ? "♥" : "♡"}</span>
                  </button>
                </div>

                <div className="featured-product-card__content">
                  <div className="featured-product-card__details">
                    <p className="featured-product-card__category">
                      {product.displayCategory}
                    </p>

                    <Link
                      to={`/products/${product.id}`}
                      className="featured-product-card__name"
                    >
                      <span className="desktop-product-name">
                        {product.name}
                      </span>
                      <span className="mobile-product-name">
                        {product.name}
                      </span>
                    </Link>

                    <p className="featured-product-card__description">
                      {product.description}
                    </p>

                    <div className="featured-product-card__rating">
                      <span className="featured-product-card__star">★</span>
                      <span>{product.rating}</span>
                      <span className="featured-product-card__reviews">
                        ({product.reviews})
                      </span>
                    </div>

                    <p className="featured-product-card__price">
                      <span className="desktop-product-price">
                        {product.displayPrice}
                      </span>
                      <span className="mobile-product-price">
                        {product.displayPrice}
                      </span>
                    </p>
                  </div>

                  <button
                    type="button"
                    className={`featured-product-card__add ${
                      isAdded ? "is-added" : ""
                    }`}
                    onClick={() => handleAddToBag(product)}
                  >
                    {isAdded ? "Added to Bag" : "Add to Bag"}
                  </button>
                </div>
              </article>
            );
          })}

          {filteredProducts.length === 0 && (
            <p className="featured-products__message">
              No featured products available in this category.
            </p>
          )}
        </div>
      )}
    </section>
  );
}

export default FeaturedProducts;
