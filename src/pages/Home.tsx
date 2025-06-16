import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    "home" | "medicines" | "supplements" | "oils" | "cosmetics"
  >("home");

  const [showAccountDropdown, setShowAccountDropdown] = useState(false);
  const navigate = useNavigate();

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
            <a
              href="#"
              className={activeTab === "home" ? "active" : ""}
              onClick={() => setActiveTab("home")}
            >
              Home
            </a>
            <a
              href="#"
              className={activeTab === "medicines" ? "active" : ""}
              onClick={() => setActiveTab("medicines")}
            >
              Medicines
            </a>
            <a
              href="#"
              className={activeTab === "supplements" ? "active" : ""}
              onClick={() => setActiveTab("supplements")}
            >
              Supplements
            </a>
            <a
              href="#"
              className={activeTab === "oils" ? "active" : ""}
              onClick={() => setActiveTab("oils")}
            >
              Oils
            </a>
            <a
              href="#"
              className={activeTab === "cosmetics" ? "active" : ""}
              onClick={() => setActiveTab("cosmetics")}
            >
              Cosmetics
            </a>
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
                <i className={`fas fa-chevron-${showAccountDropdown ? "up" : "down"} dropdown-arrow`}></i>
              </div>

              {showAccountDropdown && (
                <div className="dropdown-menu">
                  <a href="#" className="dropdown-item">
                    <i className="fas fa-user"></i>
                    Profile
                  </a>
                  <a href="#" className="dropdown-item">
                    <i className="fas fa-shopping-bag"></i>
                    My Orders
                  </a>
                  <a href="#" className="dropdown-item">
                    <i className="fas fa-cog"></i>
                    Settings
                  </a>
                  <div className="dropdown-divider"></div>
                  <a
                    href="#"
                    className="dropdown-item logout-item"
                    onClick={handleLogout}
                  >
                    <i className="fas fa-sign-out-alt"></i>
                    Logout
                  </a>
                </div>
              )}
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main>
        {activeTab === "home" && (
          <section className="hero">
            <div className="hero-content">
              <h2>Your Natural Health Pharmacy</h2>
              <p>
                Discover the power of plant-based medicine through our trusted
                online pharmacy. Traditional remedies meet modern care.
              </p>
              <div className="hero-buttons">
                <button className="btn btn-primary">Start Shopping</button>
                <button className="btn btn-secondary">Learn More</button>
              </div>
            </div>
            <div className="hero-image">
              <img
                src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                alt="Medicinal plants"
              />
            </div>
          </section>
        )}

        {activeTab === "medicines" && (
          <div className="page-content">
            <h3>Medicines</h3>
            <p>
              Browse our curated selection of plant-based medicines that support
              the treatment of various health conditions naturally and effectively.
            </p>
          </div>
        )}

        {activeTab === "supplements" && (
          <div className="page-content">
            <h3>Supplements</h3>
            <p>
              Choose from a wide range of herbal supplements designed to boost
              immunity, enhance digestion, improve sleep, and support overall well-being.
            </p>
          </div>
        )}

        {activeTab === "oils" && (
          <div className="page-content">
            <h3>Oils</h3>
            <p>
              Discover therapeutic plant oils for healing, massage, aromatherapy,
              and daily wellness—formulated for natural relief and care.
            </p>
          </div>
        )}

        {activeTab === "cosmetics" && (
          <div className="page-content">
            <h3>Cosmetics</h3>
            <p>
              Explore our natural cosmetic line made with medicinal herbs—gentle,
              effective, and free from synthetic chemicals.
            </p>
          </div>
        )}

        {activeTab === "home" && (
          <section className="features">
            <div className="section-title">
              <h3>Why Choose BotaniCare</h3>
              <p>
                We combine traditional plant wisdom with modern pharmaceutical
                standards to provide safe, natural healthcare options.
              </p>
            </div>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">
                  <i className="fas fa-book-medical"></i>
                </div>
                <h4>Medicinal Plant Library</h4>
                <p>
                  Access detailed information on medicinal plants, including
                  therapeutic uses, dosages, and precautions.
                </p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <i className="fas fa-user-md"></i>
                </div>
                <h4>Expert Consultations</h4>
                <p>
                  Speak with certified herbalists and naturopathic doctors for
                  personalized plant-based treatment plans.
                </p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <i className="fas fa-heartbeat"></i>
                </div>
                <h4>Health Monitoring</h4>
                <p>
                  Track your health progress and see how plant remedies support
                  your wellness journey over time.
                </p>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section social">
            <h4>Social Media</h4>
            <div className="social-links">
              <a href="#"><i className="fab fa-facebook-f"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-linkedin-in"></i></a>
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
              <li><i className="fas fa-map-marker-alt"></i> 7 Akacjowa St, Wrocław</li>
              <li><i className="fas fa-phone"></i> +48 999 888 333</li>
              <li><i className="fas fa-envelope"></i> botanicare@gmail.com</li>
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

export default Home;
