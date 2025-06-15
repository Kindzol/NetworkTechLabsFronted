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
                <i className={`fas fa-chevron-${showAccountDropdown ? 'up' : 'down'} dropdown-arrow`}></i>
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
              <h2>Your Plant-Based Healthcare Companion</h2>
              <p>
                Discover the healing power of nature with our comprehensive platform
                connecting you with plant-based remedies and expert advice.
              </p>
              <div className="hero-buttons">
                <button className="btn btn-primary">Get Started</button>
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
              Explore our collection of traditional and modern herbal remedies.
            </p>
          </div>
        )}

        {activeTab === "supplements" && (
          <div className="page-content">
            <h3>Supplements</h3>
            <p>
              Browse our range of natural supplements for your health needs.
            </p>
          </div>
        )}

        {activeTab === "oils" && (
          <div className="page-content">
            <h3>Oils</h3>
            <p>
              Find your perfect herbal tea or tincture for daily wellness.
            </p>
          </div>
        )}

        {activeTab === "cosmetics" && (
          <div className="page-content">
            <h3>Cosmetics</h3>
            <p>
              Natural and organic cosmetic products for your beauty routine.
            </p>
          </div>
        )}

        {activeTab === "home" && (
          <section className="features">
            <div className="section-title">
              <h3>Why Choose BotaniCare</h3>
              <p>
                Our platform offers a unique combination of traditional knowledge
                and modern science to support your health journey.
              </p>
            </div>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">
                  <i className="fas fa-book-medical"></i>
                </div>
                <h4>Plant Database</h4>
                <p>
                  Access our comprehensive database of medicinal plants with
                  detailed information on uses and benefits.
                </p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <i className="fas fa-user-md"></i>
                </div>
                <h4>Expert Advice</h4>
                <p>
                  Connect with certified herbalists and naturopathic doctors for
                  personalized recommendations.
                </p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <i className="fas fa-heartbeat"></i>
                </div>
                <h4>Health Tracking</h4>
                <p>
                  Monitor your health progress and track the effectiveness of your
                  plant-based treatments.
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
              Bridging traditional plant wisdom with modern healthcare for a
              healthier, more natural lifestyle.
            </p>
          </div>
          
          <div className="footer-section contact">
          <h4>Contact</h4>
          <ul className="contact-info">
            <li>
              <i className="fas fa-map-marker-alt"></i> 7 Akacjowa St, Wrocław
            </li>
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