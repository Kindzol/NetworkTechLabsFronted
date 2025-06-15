import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    "home" | "herbalMedicines" | "supplements" | "teasTinctures" | "cosmetics"
  >("home");
  const navigate = useNavigate();

  const handleLogout = (): void => {
    navigate("/");
  };

  return (
    <div className="app-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-content">
          <div className="logo">
            <span className="material-icons">spa</span>
            <h1>BotaniCare</h1>
          </div>

          <div className="nav-links">
            <button
              className={`nav-link ${activeTab === "home" ? "active" : ""}`}
              onClick={() => setActiveTab("home")}
            >
              <span className="material-icons">home</span>
              Home
            </button>
            <button
              className={`nav-link ${activeTab === "herbalMedicines" ? "active" : ""}`}
              onClick={() => setActiveTab("herbalMedicines")}
            >
              <span className="material-icons">medication</span>
              Herbal Medicines
            </button>
            <button
              className={`nav-link ${activeTab === "supplements" ? "active" : ""}`}
              onClick={() => setActiveTab("supplements")}
            >
              <span className="material-icons">vaccines</span>
              Supplements
            </button>

            <button
              className={`nav-link ${activeTab === "teasTinctures" ? "active" : ""}`}
              onClick={() => setActiveTab("teasTinctures")}
            >
              <span className="material-icons">local_drink</span>
              Teas & Tinctures
            </button>
            <button
              className={`nav-link ${activeTab === "cosmetics" ? "active" : ""}`}
              onClick={() => setActiveTab("cosmetics")}
            >
              <span className="material-icons">spa</span>
              Cosmetics
            </button>
          </div>

          <div className="auth-buttons">
            <button className="btn btn-secondary" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <div className="main-header">
          <div className="header-icon">
            <span className="material-icons">account_circle</span>
            <span>My Account</span>
          </div>
          <div className="header-icon">
            <span className="material-icons">shopping_cart</span>
            <span>Cart</span>
            <span className="cart-count">0</span>
          </div>
        </div>

        <div className="content-area">
          {activeTab === "home" && (
            <section className="hero">
              <div className="hero-content">
                <h2>Your Plant-Based Pharmacy</h2>
                <p>
                  Discover nature's healing power with our premium selection of
                  herbal medicines, supplements, and natural therapies.
                </p>
                <div className="hero-buttons">
                  <button className="btn btn-primary">Shop Now</button>
                  <button className="btn btn-secondary">Learn More</button>
                </div>
              </div>
              <div className="hero-image">
                <img
                  src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80"
                  alt="Medicinal plants"
                />
              </div>
            </section>
          )}

          {activeTab === "herbalMedicines" && (
            <div className="page-content">
              <h3>Herbal Medicines</h3>
              <p>
                Explore our collection of traditional and modern herbal
                remedies.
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

          {activeTab === "teasTinctures" && (
            <div className="page-content">
              <h3>Teas & Tinctures</h3>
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
        </div>
      </div>
    </div>
  );
};

export default Home;
