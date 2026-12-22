
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  removeFromCart,
  updateCartQuantity,
} from "../features/cart/cartSlice";
import "./Cart.css";

function Cart() {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const shipping = subtotal >= 75 || subtotal === 0 ? 0 : 5.99;
  const total = subtotal + shipping;

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);

  const handleQuantityChange = (item, quantity) => {
    if (quantity < 1 || quantity > item.stock) return;

    dispatch(
      updateCartQuantity({
        id: item.id,
        quantity,
      }),
    );
  };

  if (cartItems.length === 0) {
    return (
      <section className="cart-page">
        <div className="cart-empty">
          <div className="cart-empty__icon">🛍️</div>

          <h1>Your Bag is Empty</h1>

          <p>
            Looks like you haven't added anything to your bag yet.
            Discover something you'll love.
          </p>

          <Link to="/products" className="cart-continue-btn">
            Continue Shopping
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <div className="cart-container">
        <div className="cart-heading">
          <div>
            <span className="cart-eyebrow">YOUR SELECTION</span>
            <h1>Shopping Bag</h1>
            <p>
              {cartItems.reduce(
                (total, item) => total + item.quantity,
                0,
              )}{" "}
              items in your bag
            </p>
          </div>

          <Link to="/products" className="cart-back-link">
            Continue Shopping →
          </Link>
        </div>

        <div className="cart-layout">
          <div className="cart-items">
            <div className="cart-items__header">
              <span>PRODUCT</span>
              <span>QUANTITY</span>
              <span>TOTAL</span>
            </div>

            {cartItems.map((item) => (
              <article className="cart-item" key={item.id}>
                <div className="cart-item__product">
                  <Link to={`/products/${item.id}`}>
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="cart-item__image"
                    />
                  </Link>

                  <div className="cart-item__details">
                    <span className="cart-item__category">
                      {item.brand || item.category}
                    </span>

                    <Link
                      to={`/products/${item.id}`}
                      className="cart-item__title"
                    >
                      {item.title}
                    </Link>

                    <span className="cart-item__price">
                      {formatPrice(item.price)}
                    </span>

                    <button
                      className="cart-remove"
                      onClick={() =>
                        dispatch(removeFromCart(item.id))
                      }
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div className="cart-quantity">
                  <button
                    onClick={() =>
                      handleQuantityChange(item, item.quantity - 1)
                    }
                    disabled={item.quantity <= 1}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      handleQuantityChange(item, item.quantity + 1)
                    }
                    disabled={item.quantity >= item.stock}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <div className="cart-item__total">
                  {formatPrice(item.price * item.quantity)}
                </div>
              </article>
            ))}
          </div>

          <aside className="cart-summary">
            <h2>Order Summary</h2>

            <div className="cart-summary__row">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>

            <div className="cart-summary__row">
              <span>Shipping</span>
              <span>
                {shipping === 0 ? "FREE" : formatPrice(shipping)}
              </span>
            </div>

            <p className="cart-shipping-note">
              {subtotal >= 75
                ? "You've unlocked free shipping!"
                : `Add ${formatPrice(75 - subtotal)} more for free shipping.`}
            </p>

            <div className="cart-summary__divider" />

            <div className="cart-summary__total">
              <span>Total</span>
              <strong>{formatPrice(total)}</strong>
            </div>

            <Link to="/checkout" className="cart-checkout-btn">
              Proceed to Checkout →
            </Link>

            <p className="cart-secure-note">
              Secure checkout · Easy returns
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default Cart;
