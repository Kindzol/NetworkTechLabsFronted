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
      {/* Header */}
      <header className="header">
        <nav className="navbar">
          <div className="logo">
            <i className="fas fa-leaf"></i>
            <h1>BotaniCare</h1>
          </div>
          <div className="nav-links">
            <a href="#" className={activeTab === "home" ? "active" : ""} onClick={() => setActiveTab("home")}>
              Home
            </a>
            <a href="#" className={activeTab === "herbalMedicines" ? "active" : ""} onClick={() => setActiveTab("herbalMedicines")}>
              Herbal Medicines
            </a>
            <a href="#" className={activeTab === "supplements" ? "active" : ""} onClick={() => setActiveTab("supplements")}>
              Supplements
            </a>
            <a href="#" className={activeTab === "teasTinctures" ? "active" : ""} onClick={() => setActiveTab("teasTinctures")}>
              Teas & Tinctures
            </a>
          </div>
          <div className="auth-buttons">
            <button className="btn btn-secondary" onClick={handleLogout}>
              Logout
            </button>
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

        {activeTab === "herbalMedicines" && (
          <div className="page-content">
            <h3>Herbal Medicines</h3>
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
          <div className="footer-about">
            <div className="footer-logo">
              <i className="fas fa-leaf"></i>
              <h2>BotaniCare</h2>
            </div>
            <p>
              Bridging traditional plant wisdom with modern healthcare for a
              healthier, more natural lifestyle.
            </p>
            <div className="social-links">
              <a href="#"><i className="fab fa-facebook-f"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#">Home</a></li>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Services</a></li>
              <li><a href="#">Testimonials</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
          <div className="footer-links">
            <h4>Services</h4>
            <ul>
              <li><a href="#">Plant Database</a></li>
              <li><a href="#">Consultations</a></li>
              <li><a href="#">Health Plans</a></li>
              <li><a href="#">Workshops</a></li>
              <li><a href="#">Community</a></li>
            </ul>
          </div>
          <div className="footer-links">
            <h4>Contact</h4>
            <ul>
              <li>
                <i className="fas fa-map-marker-alt"></i> 123 Green St, Nature City
              </li>
              <li><i className="fas fa-phone"></i> +1 (555) 123-4567</li>
              <li><i className="fas fa-envelope"></i> info@botanicare.com</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2023 BotaniCare. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;