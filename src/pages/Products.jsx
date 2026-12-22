
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { addToCart } from "../features/cart/cartSlice";
import {
  addToWishlist,
  removeFromWishlist,
} from "../features/wishlist/wishlistSlice";

import { getProducts, getCategories } from "../services/productService";

import "./Products.css";

function Products() {
  const dispatch = useDispatch();

  const wishlistItems = useSelector(
    (state) => state.wishlist.items,
  );

  const [searchParams, setSearchParams] = useSearchParams();

  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "all",
  );

  const [sortBy, setSortBy] = useState("featured");
  const [searchTerm, setSearchTerm] = useState(
    searchParams.get("search") || "",
  );

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minRating, setMinRating] = useState("0");
  const [selectedBrand, setSelectedBrand] = useState("all");
  const [availability, setAvailability] = useState("all");
  const [addedProducts, setAddedProducts] = useState([]);

  // URL se search aur category sync karna
  useEffect(() => {
    setSelectedCategory(searchParams.get("category") || "all");
    setSearchTerm(searchParams.get("search") || "");
  }, [searchParams]);

  // Fetch Products
  const {
    data: productsData,
    isLoading: productsLoading,
    isError: productsError,
    error: productsErrorDetails,
  } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  // Fetch Categories
  const {
    data: categoriesData,
    isLoading: categoriesLoading,
    isError: categoriesError,
    error: categoriesErrorDetails,
  } = useQuery({
    queryKey: ["productCategories"],
    queryFn: getCategories,
  });

  const allProducts = productsData?.products || [];
  const categories = categoriesData || [];

  // Loading State
  if (productsLoading || categoriesLoading) {
    return (
      <div className="products-loading">
        <p>Loading products...</p>
      </div>
    );
  }

  // Error State
  if (productsError || categoriesError) {
    return (
      <div className="products-error">
        <p>
          Something went wrong:{" "}
          {productsErrorDetails?.message ||
            categoriesErrorDetails?.message}
        </p>
      </div>
    );
  }

  // Unique Brands
  const brands = [
    ...new Set(
      allProducts.map((product) => product.brand).filter(Boolean),
    ),
  ].sort();

  // ShopEase Category Mapping
  const shopEaseCategoryMap = {
    electronics: [
      "laptops",
      "smartphones",
      "tablets",
      "mobile-accessories",
    ],

    fashion: [
      "mens-shirts",
      "mens-shoes",
      "mens-watches",
      "womens-dresses",
      "womens-shoes",
      "womens-watches",
      "tops",
    ],

    beauty: [
      "beauty",
      "fragrances",
      "skin-care",
    ],

    "home-living": [
      "furniture",
      "home-decoration",
      "kitchen-accessories",
    ],

    accessories: [
      "womens-bags",
      "womens-jewellery",
      "sunglasses",
      "sports-accessories",
    ],
  };

  // Category Change
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);

    const newParams = new URLSearchParams(searchParams);

    if (category === "all") {
      newParams.delete("category");
    } else {
      newParams.set("category", category);
    }

    setSearchParams(newParams);
  };

  // Add to Cart
  function handleAddToBag(product) {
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
      current.includes(product.id)
        ? current
        : [...current, product.id],
    );

    setTimeout(() => {
      setAddedProducts((current) =>
        current.filter((id) => id !== product.id),
      );
    }, 1200);
  }

  // Wishlist Add / Remove
  function handleWishlistToggle(product) {
    const isWishlisted = wishlistItems.some(
      (item) => item.id === product.id,
    );

    if (isWishlisted) {
      dispatch(removeFromWishlist(product.id));
    } else {
      dispatch(
        addToWishlist({
          id: product.id,
          title: product.title,
          price: product.price,
          thumbnail: product.thumbnail,
          category: product.category,
          brand: product.brand,
          stock: product.stock,
          rating: product.rating,
        }),
      );
    }
  }

  // Search and Filters
  let filteredProducts = allProducts.filter((product) => {
    // Category Filter
    const selectedApiCategories =
      shopEaseCategoryMap[selectedCategory];

    const matchesCategory =
      selectedCategory === "all" ||
      (selectedApiCategories
        ? selectedApiCategories.includes(product.category)
        : product.category === selectedCategory);

    // Search Filter
    const searchText = searchTerm.trim().toLowerCase();

    const searchableText = [
      product.title || "",
      product.description || "",
      product.category || "",
      product.brand || "",
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch = searchableText.includes(searchText);

    // Price Filter
    const matchesMinPrice =
      minPrice === "" ||
      product.price >= Number(minPrice);

    const matchesMaxPrice =
      maxPrice === "" ||
      product.price <= Number(maxPrice);

    // Rating Filter
    const matchesRating =
      product.rating >= Number(minRating);

    // Brand Filter
    const matchesBrand =
      selectedBrand === "all" ||
      product.brand === selectedBrand;

    // Availability Filter
    const matchesAvailability =
      availability === "all" ||
      (availability === "in-stock" && product.stock > 0) ||
      (availability === "out-of-stock" && product.stock === 0);

    return (
      matchesCategory &&
      matchesSearch &&
      matchesMinPrice &&
      matchesMaxPrice &&
      matchesRating &&
      matchesBrand &&
      matchesAvailability
    );
  });

  // Sorting
  if (sortBy === "price-asc") {
    filteredProducts.sort(
      (a, b) => a.price - b.price,
    );
  } else if (sortBy === "price-desc") {
    filteredProducts.sort(
      (a, b) => b.price - a.price,
    );
  } else if (sortBy === "rating") {
    filteredProducts.sort(
      (a, b) => b.rating - a.rating,
    );
  }

  // Clear Filters
  const clearFilters = () => {
    setSelectedCategory("all");
    setSearchTerm("");
    setMinPrice("");
    setMaxPrice("");
    setMinRating("0");
    setSelectedBrand("all");
    setAvailability("all");
    setSortBy("featured");

    setSearchParams({});
  };

  return (
    <section className="products-page">
      {/* Breadcrumb */}
      <nav
        className="products-breadcrumb"
        aria-label="Breadcrumb"
      >
        <Link to="/">Home</Link>
        <span>›</span>
        <span>Shop</span>
        <span>›</span>
        <span>All Products</span>
      </nav>

      {/* Page Header */}
      <div className="products-page-header">
        <div>
          <h1>All Curated Products</h1>

          <p>
            Showing {filteredProducts.length} of{" "}
            {allProducts.length} products across{" "}
            {categories.length} categories
          </p>
        </div>

        <div className="products-header-controls">
          <label htmlFor="product-sort">Sort by</label>

          <select
            id="product-sort"
            value={sortBy}
            onChange={(event) =>
              setSortBy(event.target.value)
            }
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      {/* Category Pills */}
      <div className="products-category-pills">
        <button
          type="button"
          className={
            selectedCategory === "all" ? "active" : ""
          }
          onClick={() => handleCategoryChange("all")}
        >
          All Categories
        </button>

        {categories.map((category) => (
          <button
            key={category.slug}
            type="button"
            className={
              selectedCategory === category.slug
                ? "active"
                : ""
            }
            onClick={() =>
              handleCategoryChange(category.slug)
            }
          >
            {category.name}
          </button>
        ))}
      </div>

      <div className="products-layout">
        {/* Sidebar */}
        <aside className="products-sidebar">
          {/* Categories */}
          <div className="products-filter-group">
            <h3>Categories</h3>

            {categories.map((category) => (
              <button
                key={category.slug}
                type="button"
                className={
                  selectedCategory === category.slug
                    ? "active"
                    : ""
                }
                onClick={() =>
                  handleCategoryChange(category.slug)
                }
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Price Range */}
          <div className="products-filter-group">
            <h3>Price Range</h3>

            <label htmlFor="min-price">
              Minimum Price
            </label>

            <input
              id="min-price"
              type="number"
              min="0"
              placeholder="Min price"
              value={minPrice}
              onChange={(event) =>
                setMinPrice(event.target.value)
              }
            />

            <label htmlFor="max-price">
              Maximum Price
            </label>

            <input
              id="max-price"
              type="number"
              min="0"
              placeholder="Max price"
              value={maxPrice}
              onChange={(event) =>
                setMaxPrice(event.target.value)
              }
            />
          </div>

          {/* Rating */}
          <div className="products-filter-group">
            <h3>Rating</h3>

            <select
              id="product-rating"
              value={minRating}
              onChange={(event) =>
                setMinRating(event.target.value)
              }
            >
              <option value="0">All Ratings</option>
              <option value="4">4 Stars & Above</option>
              <option value="3">3 Stars & Above</option>
              <option value="2">2 Stars & Above</option>
            </select>
          </div>

          {/* Brand */}
          <div className="products-filter-group">
            <h3>Brand</h3>

            <select
              id="product-brand"
              value={selectedBrand}
              onChange={(event) =>
                setSelectedBrand(event.target.value)
              }
            >
              <option value="all">All Brands</option>

              {brands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </div>

          {/* Availability */}
          <div className="products-filter-group">
            <h3>Availability</h3>

            <select
              id="product-availability"
              value={availability}
              onChange={(event) =>
                setAvailability(event.target.value)
              }
            >
              <option value="all">All Products</option>
              <option value="in-stock">In Stock</option>
              <option value="out-of-stock">
                Out of Stock
              </option>
            </select>
          </div>

          {/* Search */}
          <div className="products-filter-group">
            <h3>Search Products</h3>

            <input
              type="search"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
            />
          </div>

          {/* Clear Filters */}
          <button
            type="button"
            className="clear-filters-button"
            onClick={clearFilters}
          >
            Clear All Filters
          </button>
        </aside>

        {/* Products Results */}
        <div className="products-results">
          {filteredProducts.length > 0 ? (
            <div className="products-grid">
              {filteredProducts.map((product) => {
                const isAdded = addedProducts.includes(
                  product.id,
                );

                const isWishlisted = wishlistItems.some(
                  (item) => item.id === product.id,
                );

                return (
                  <article
                    className="product-card"
                    key={product.id}
                  >
                    {/* Product Image */}
                    <div className="product-card-image">
                      <Link
                        to={`/products/${product.id}`}
                        className="product-details-link"
                      >
                        <img
                          src={product.thumbnail}
                          alt={product.title}
                        />
                      </Link>

                      {product.discountPercentage > 10 && (
                        <span className="product-discount">
                          {Math.round(
                            product.discountPercentage,
                          )}
                          % OFF
                        </span>
                      )}

                      {/* Wishlist */}
                      <button
                        type="button"
                        className={`product-wishlist ${
                          isWishlisted
                            ? "is-wishlisted"
                            : ""
                        }`}
                        aria-label={
                          isWishlisted
                            ? "Remove from wishlist"
                            : "Add to wishlist"
                        }
                        aria-pressed={isWishlisted}
                        onClick={() =>
                          handleWishlistToggle(product)
                        }
                      >
                        {isWishlisted ? "♥" : "♡"}
                      </button>
                    </div>

                    {/* Product Details */}
                    <div className="product-card-details">
                      <span className="product-category">
                        {categories.find(
                          (category) =>
                            category.slug === product.category,
                        )?.name || product.category}
                      </span>

                      <h2>
                        <Link
                          to={`/products/${product.id}`}
                          className="product-details-link"
                        >
                          {product.title}
                        </Link>
                      </h2>

                      <p className="product-description">
                        {product.description}
                      </p>

                      <div className="product-card-meta">
                        <span className="product-price">
                          ${product.price.toFixed(2)}
                        </span>

                        <span className="product-rating">
                          ★ {product.rating}
                        </span>
                      </div>
                    </div>

                    {/* Add to Bag */}
                    <div className="product-card-footer">
                      <button
                        type="button"
                        className={`add-to-bag-button ${
                          isAdded ? "is-added" : ""
                        }`}
                        onClick={() =>
                          handleAddToBag(product)
                        }
                      >
                        {isAdded
                          ? "Added to Bag"
                          : "Add to Bag"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="products-empty-state">
              <h2>No matching products found</h2>

              <p>
                Try clearing one or more filters or
                browsing all categories.
              </p>

              <button
                type="button"
                onClick={clearFilters}
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Products;
