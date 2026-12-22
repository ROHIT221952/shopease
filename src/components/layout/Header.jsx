
import { useState, useEffect, useRef } from "react";
import {
  Link,
  NavLink,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";

import { getProducts } from "../../services/productService";

import "./Header.css";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const searchWrapperRef = useRef(null);

  const selectedCategory = new URLSearchParams(
    location.search,
  ).get("category");

  const cartCount = useSelector((state) =>
    state.cart.items.reduce(
      (total, item) => total + item.quantity,
      0,
    ),
  );

  const wishlistCount = useSelector(
    (state) => state.wishlist.items.length,
  );

  // Fetch products for search suggestions
  const { data: productsData } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  const allProducts = productsData?.products || [];

  // Close mobile menu on desktop resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        !event.target.closest(
          ".header-search-wrapper, .mobile-search-wrapper",
        )
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick,
      );
    };
  }, []);

  // Close suggestions with Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const categories = [
    { label: "Electronics", slug: "electronics" },
    { label: "Fashion", slug: "fashion" },
    { label: "Beauty", slug: "beauty" },
    { label: "Home & Living", slug: "home-living" },
    { label: "Accessories", slug: "accessories" },
  ];

  const toggleMenu = () => {
    setIsMenuOpen((previous) => !previous);
  };

  // Search suggestions
  const searchText = searchTerm.trim().toLowerCase();

  const suggestions = searchText.length > 0
    ? allProducts
        .filter((product) => {
          const searchableText = [
            product.title || "",
            product.description || "",
            product.category || "",
            product.brand || "",
          ]
            .join(" ")
            .toLowerCase();

          return searchableText.includes(searchText);
        })
        .slice(0, 6)
    : [];

  // Submit search
  function handleSearch(event) {
    event.preventDefault();

    const trimmedSearch = searchTerm.trim();

    if (!trimmedSearch) return;

    navigate(
      `/products?search=${encodeURIComponent(trimmedSearch)}`,
    );

    setShowSuggestions(false);
    setIsMenuOpen(false);
  }

  // Open selected product
  function handleSuggestionClick(productId) {
    navigate(`/products/${productId}`);

    setSearchTerm("");
    setShowSuggestions(false);
    setIsMenuOpen(false);
  }

  // Search input
  function handleSearchChange(event) {
    setSearchTerm(event.target.value);
    setShowSuggestions(true);
  }

  // Suggestions component
  function SearchSuggestions() {
    if (!showSuggestions || !searchText) {
      return null;
    }

    return (
      <div className="search-suggestions">
        {suggestions.length > 0 ? (
          <>
            <div className="search-suggestions-heading">
              Products
            </div>

            {suggestions.map((product) => (
              <button
                type="button"
                className="search-suggestion-item"
                key={product.id}
                onClick={() =>
                  handleSuggestionClick(product.id)
                }
              >
                <img
                  src={product.thumbnail}
                  alt={product.title}
                />

                <span className="search-suggestion-info">
                  <span className="search-suggestion-title">
                    {product.title}
                  </span>

                  <span className="search-suggestion-category">
                    {product.category}
                  </span>
                </span>

                <span className="search-suggestion-price">
                  ${product.price.toFixed(2)}
                </span>
              </button>
            ))}

            <button
              type="button"
              className="search-view-all"
              onClick={handleSearch}
            >
              View all results for "{searchTerm}"
            </button>
          </>
        ) : (
          <div className="search-no-results">
            No products found for "{searchTerm}"
          </div>
        )}
      </div>
    );
  }

  return (
    <header className="site-header">
      <div className="header-container">
        {/* Mobile Menu Button */}
        <button
          type="button"
          className="header-menu-button"
          onClick={toggleMenu}
          aria-label={
            isMenuOpen ? "Close menu" : "Open menu"
          }
          aria-expanded={isMenuOpen}
        >
          <span className="material-symbols-outlined">
            {isMenuOpen ? "close" : "menu"}
          </span>
        </button>

        {/* Brand Logo */}
        <Link to="/" className="header-logo">
          <span className="header-logo-icon">
            <span className="material-symbols-outlined">
              storefront
            </span>
          </span>

          <span className="header-logo-text">
            ShopEase
          </span>
        </Link>

        {/* Category Navigation */}
        <nav
          className="header-navigation"
          aria-label="Main categories"
        >
          {categories.map((category) => (
            <NavLink
              to={`/products?category=${category.slug}`}
              key={category.slug}
              className={() =>
                selectedCategory === category.slug
                  ? "active"
                  : ""
              }
            >
              {category.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Search */}
        <div
          className="header-search-wrapper"
          ref={searchWrapperRef}
        >
          <form
            className="header-search"
            role="search"
            onSubmit={handleSearch}
          >
            <input
              type="search"
              value={searchTerm}
              onChange={handleSearchChange}
              onFocus={() => setShowSuggestions(true)}
              placeholder="Search headphones, knitwear, ceramics..."
              aria-label="Search ShopEase catalog"
              autoComplete="off"
            />

            {searchTerm && (
              <button
                type="button"
                className="search-clear-button"
                aria-label="Clear search"
                onClick={() => {
                  setSearchTerm("");
                  setShowSuggestions(false);
                }}
              >
                <span className="material-symbols-outlined">
                  close
                </span>
              </button>
            )}

            <button type="submit" aria-label="Submit search">
              <span className="material-symbols-outlined">
                search
              </span>
            </button>
          </form>

          <SearchSuggestions />
        </div>

        {/* Header Actions */}
        <div className="header-actions">
          <Link to="/account" className="header-account">
            <span className="material-symbols-outlined">
              person
            </span>
            <span className="header-action-label">
              Account
            </span>
          </Link>

          <Link
            to="/wishlist"
            className="header-icon-button"
            aria-label={`Wishlist, ${wishlistCount} items`}
          >
            <span className="material-symbols-outlined">
              favorite
            </span>

            <span className="header-count wishlist-count">
              {wishlistCount}
            </span>
          </Link>

          <Link to="/cart" className="header-bag">
            <span className="material-symbols-outlined">
              shopping_bag
            </span>

            <span className="header-action-label">
              Bag
            </span>

            <span className="header-count bag-count">
              {cartCount}
            </span>
          </Link>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMenuOpen && (
        <nav
          className="mobile-navigation"
          aria-label="Mobile navigation"
        >
          {/* Mobile Search */}
          <div className="mobile-search-wrapper">
            <form
              className="mobile-search"
              role="search"
              onSubmit={handleSearch}
            >
              <input
                type="search"
                value={searchTerm}
                onChange={handleSearchChange}
                onFocus={() => setShowSuggestions(true)}
                placeholder="Search ShopEase..."
                aria-label="Search catalog"
                autoComplete="off"
              />

              {searchTerm && (
                <button
                  type="button"
                  className="search-clear-button"
                  aria-label="Clear search"
                  onClick={() => {
                    setSearchTerm("");
                    setShowSuggestions(false);
                  }}
                >
                  <span className="material-symbols-outlined">
                    close
                  </span>
                </button>
              )}

              <button
                type="submit"
                aria-label="Submit search"
              >
                <span className="material-symbols-outlined">
                  search
                </span>
              </button>
            </form>

            <SearchSuggestions />
          </div>

          {/* Mobile Categories */}
          <div className="mobile-category-links">
            {categories.map((category) => (
              <NavLink
                to={`/products?category=${category.slug}`}
                key={category.slug}
                onClick={() => setIsMenuOpen(false)}
                className={() =>
                  selectedCategory === category.slug
                    ? "active"
                    : ""
                }
              >
                {category.label}
              </NavLink>
            ))}
          </div>

          {/* Mobile Account Links */}
          <div className="mobile-account-links">
            <Link
              to="/account"
              onClick={() => setIsMenuOpen(false)}
            >
              Account
            </Link>

            <Link
              to="/login"
              onClick={() => setIsMenuOpen(false)}
            >
              Sign In
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}

export default Header;
