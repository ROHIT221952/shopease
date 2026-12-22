import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  UserRound,
  Package,
  Heart,
  ShoppingBag,
  LogOut,
  ArrowRight,
  Mail,
  Phone,
  AtSign,
} from "lucide-react";

import { logout } from "../features/auth/authSlice";

import "./Account.css";

function Account() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((state) => state.auth.user);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  const cartItems = useSelector((state) => state.cart.items);
  const wishlistItems = useSelector((state) => state.wishlist.items);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated || !user) {
    return null;
  }

  const fullName = `${user.firstName || ""} ${user.lastName || ""}`.trim();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  return (
    <section className="account-page">
      <div className="account-container">
        <div className="account-page-heading">
          <span className="account-eyebrow">MY ACCOUNT</span>
          <h1>Account Dashboard</h1>
          <p>Manage your account and shopping activities.</p>
        </div>

        <div className="account-layout">
          <aside className="account-sidebar">
            <div className="account-user-card">
              <img
                src={user.image}
                alt={fullName || "User"}
                className="account-user-avatar"
              />

              <h3>{fullName || user.username}</h3>
              <p>{user.email}</p>
            </div>

            <nav className="account-navigation">
              <Link to="/account" className="account-nav-link active">
                <UserRound size={18} />
                <span>Dashboard</span>
              </Link>

              <Link to="/wishlist" className="account-nav-link">
                <Heart size={18} />
                <span>My Wishlist</span>
                <span className="account-nav-count">
                  {wishlistItems.length}
                </span>
              </Link>

              <Link to="/cart" className="account-nav-link">
                <ShoppingBag size={18} />
                <span>Shopping Bag</span>
                <span className="account-nav-count">{cartItems.length}</span>
              </Link>

              <div className="account-nav-divider" />

              <button
                type="button"
                className="account-nav-link account-logout"
                onClick={handleLogout}
              >
                <LogOut size={18} />
                <span>Sign Out</span>
              </button>
            </nav>
          </aside>

          <main className="account-main">
            <div className="account-welcome">
              <div>
                <span className="account-eyebrow">WELCOME TO SHOPEASE</span>
                <h2>Hello, {user.firstName || user.username}!</h2>
                <p>Welcome back. Here's an overview of your account.</p>
              </div>

              <img
                src={user.image}
                alt={fullName || "User"}
                className="account-welcome-avatar"
              />
            </div>

            <div className="account-stats">
              <Link to="/wishlist" className="account-stat-card">
                <div className="account-stat-icon">
                  <Heart size={21} />
                </div>
                <div>
                  <span>Wishlist Items</span>
                  <h3>{wishlistItems.length}</h3>
                </div>
                <ArrowRight size={17} className="account-stat-arrow" />
              </Link>

              <Link to="/cart" className="account-stat-card">
                <div className="account-stat-icon">
                  <ShoppingBag size={21} />
                </div>
                <div>
                  <span>Bag Items</span>
                  <h3>{cartItems.length}</h3>
                </div>
                <ArrowRight size={17} className="account-stat-arrow" />
              </Link>

              <div className="account-stat-card account-orders-card">
                <div className="account-stat-icon">
                  <Package size={21} />
                </div>
                <div>
                  <span>My Orders</span>
                  <h3>0</h3>
                </div>
                <span className="account-coming-soon">Coming soon</span>
              </div>
            </div>

            <div className="account-details-card">
              <div className="account-section-heading">
                <div>
                  <span className="account-eyebrow">PERSONAL INFORMATION</span>
                  <h3>Account Details</h3>
                </div>
              </div>

              <div className="account-details-grid">
                <div className="account-detail-item">
                  <div className="account-detail-icon">
                    <UserRound size={17} />
                  </div>
                  <div>
                    <span>Full Name</span>
                    <p>{fullName || "Not available"}</p>
                  </div>
                </div>

                <div className="account-detail-item">
                  <div className="account-detail-icon">
                    <AtSign size={17} />
                  </div>
                  <div>
                    <span>Username</span>
                    <p>{user.username || "Not available"}</p>
                  </div>
                </div>

                <div className="account-detail-item">
                  <div className="account-detail-icon">
                    <Mail size={17} />
                  </div>
                  <div>
                    <span>Email Address</span>
                    <p>{user.email || "Not available"}</p>
                  </div>
                </div>

                <div className="account-detail-item">
                  <div className="account-detail-icon">
                    <Phone size={17} />
                  </div>
                  <div>
                    <span>Phone Number</span>
                    <p>{user.phone || "Not available"}</p>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </section>
  );
}

export default Account;
