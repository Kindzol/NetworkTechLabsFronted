import React from "react";
import "./Home.css";

const Home: React.FC = () => {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <h2>Your Natural Health Pharmacy</h2>
          <p>
            Discover the power of plant-based medicine through our trusted
            online pharmacy. Traditional remedies meet modern care.
          </p>
          <div className="hero-buttons">
            <button
              className="btn btn-primary"
              onClick={() => window.location.href = "/medicines"}
            >
              Start Shopping
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => window.open("https://wppt.pwr.edu.pl", "_blank")}
            >
              Learn More
            </button>
          </div>
        </div>
        <div className="hero-image">
          <img
            // src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
            src={require("herbs2.webp")}
            alt="Medicinal plants"
          />
        </div>
      </section>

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
    </>
  );
};

export default Home;