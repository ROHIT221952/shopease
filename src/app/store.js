
import { configureStore } from "@reduxjs/toolkit";

import cartReducer from "../features/cart/cartSlice";
import wishlistReducer from "../features/wishlist/wishlistSlice";
import authReducer from "../features/auth/authSlice";

// Load saved cart
const loadCart = () => {
  try {
    const savedCart = localStorage.getItem("shopease-cart");
    return savedCart ? JSON.parse(savedCart) : [];
  } catch {
    return [];
  }
};

// Load saved wishlist
const loadWishlist = () => {
  try {
    const savedWishlist = localStorage.getItem("shopease-wishlist");
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  } catch {
    return [];
  }
};

// Load saved authentication
const loadAuth = () => {
  try {
    const savedAuth = localStorage.getItem("shopease-auth");

    return savedAuth
      ? JSON.parse(savedAuth)
      : {
          user: null,
          token: null,
          isAuthenticated: false,
        };
  } catch {
    return {
      user: null,
      token: null,
      isAuthenticated: false,
    };
  }
};

// Configure Redux Store
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    wishlist: wishlistReducer,
    auth: authReducer,
  },

  preloadedState: {
    cart: {
      items: loadCart(),
    },

    wishlist: {
      items: loadWishlist(),
    },

    auth: loadAuth(),
  },
});

// Persist Redux state in localStorage
store.subscribe(() => {
  const state = store.getState();

  localStorage.setItem(
    "shopease-cart",
    JSON.stringify(state.cart.items),
  );

  localStorage.setItem(
    "shopease-wishlist",
    JSON.stringify(state.wishlist.items),
  );

  localStorage.setItem(
    "shopease-auth",
    JSON.stringify(state.auth),
  );
});
