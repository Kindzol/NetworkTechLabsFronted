import React, { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import "./Layout.css";

const Layout: React.FC = () => {
  const [showAccountDropdown, setShowAccountDropdown] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = (): void => {
    navigate("/");
  };

  const toggleAccountDropdown = (): void => {
    setShowAccountDropdown(!showAccountDropdown);
  };

  const handleClickOutside = (): void => {
    if (showAccountDropdown) {
      setShowAccountDropdown(false);
    }
  };

  return (
    <div className="app-container" onClick={handleClickOutside}>
      {/* Header */}
      <header className="header">
        <nav className="navbar">
          <div className="logo">
            <i className="fas fa-leaf"></i>
            <h1>BotaniCare</h1>
          </div>
          <div className="nav-links">
            <Link
              to="/home"
              className={location.pathname === "/home" ? "active" : ""}
            >
              Home
            </Link>
            <Link
              to="/medicines"
              className={location.pathname === "/medicines" ? "active" : ""}
            >
              Medicines
            </Link>
            <Link
              to="/supplements"
              className={location.pathname === "/supplements" ? "active" : ""}
            >
              Supplements
            </Link>
            <Link
              to="/oils"
              className={location.pathname === "/oils" ? "active" : ""}
            >
              Oils
            </Link>
            <Link
              to="/cosmetics"
              className={location.pathname === "/cosmetics" ? "active" : ""}
            >
              Cosmetics
            </Link>
          </div>

          <div className="user-actions">
            <div className="cart-icon">
              <i className="fas fa-shopping-cart"></i>
              <span className="cart-badge">0</span>
            </div>

            <div
              className="account-dropdown"
              onClick={(e) => {
                e.stopPropagation();
                toggleAccountDropdown();
              }}
            >
              <div className="account-trigger">
                <i className="fas fa-user-circle"></i>
                <span>My Account</span>
                <i
                  className={`fas fa-chevron-${
                    showAccountDropdown ? "up" : "down"
                  } dropdown-arrow`}
                ></i>
              </div>

              {showAccountDropdown && (
                <div className="dropdown-menu">
                  <Link to="/profile" className="dropdown-item">
                    <i className="fas fa-user"></i>
                    Profile
                  </Link>
                  <Link to="/orders" className="dropdown-item">
                    <i className="fas fa-shopping-bag"></i>
                    My Orders
                  </Link>
                  <Link to="/settings" className="dropdown-item">
                    <i className="fas fa-cog"></i>
                    Settings
                  </Link>
                  <div className="dropdown-divider"></div>
                  <Link
                    to="/"
                    className="dropdown-item logout-item"
                    onClick={handleLogout}
                  >
                    <i className="fas fa-sign-out-alt"></i>
                    Logout
                  </Link>
                </div>
              )}
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section social">
            <h4>Social Media</h4>
            <div className="social-links">
              <a href="#">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>

          <div className="footer-center">
            <div className="footer-logo">
              <i className="fas fa-leaf"></i>
              <h2>BotaniCare</h2>
            </div>
            <p>
              Bridging traditional plant-based healing with trusted healthcare
              solutions. BotaniCare is your modern natural pharmacy.
            </p>
          </div>

          <div className="footer-section contact">
            <h4>Contact</h4>
            <ul className="contact-info">
              <li>
                <i className="fas fa-map-marker-alt"></i> 7 Akacjowa St, Wrocław
              </li>
              <li>
                <i className="fas fa-phone"></i> +48 999 888 333
              </li>
              <li>
                <i className="fas fa-envelope"></i> botanicare@gmail.com
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 BotaniCare. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;