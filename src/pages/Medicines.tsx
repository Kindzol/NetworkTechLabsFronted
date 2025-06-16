import React, { useState } from "react";
import "./Medicines.css";

interface Medicine {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

const Medicines: React.FC = () => {
  const [cartItems, setCartItems] = useState<number>(0);
  const [medicines] = useState<Medicine[]>([
    {
      id: 1,
      name: "Echinacea Tincture",
      description: "Immune system support, 50ml",
      price: 12.99,
      image: "https://images.unsplash.com/photo-1598047898032-547f1b476b33?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      category: "immune"
    },
    {
      id: 2,
      name: "Valerian Root Capsules",
      description: "Natural sleep aid, 60 capsules",
      price: 15.50,
      image: "https://images.unsplash.com/photo-1598515214211-89d3c7349cbe?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      category: "sleep"
    },
    {
      id: 3,
      name: "Turmeric & Ginger Blend",
      description: "Anti-inflammatory, 90 capsules",
      price: 18.75,
      image: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      category: "pain"
    },
    {
      id: 4,
      name: "Milk Thistle Extract",
      description: "Liver support, 30ml",
      price: 14.25,
      image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      category: "detox"
    },
    {
      id: 5,
      name: "St. John's Wort",
      description: "Mood support, 60 tablets",
      price: 16.99,
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      category: "mood"
    },
    {
      id: 6,
      name: "Peppermint Oil Capsules",
      description: "Digestive support, 30 capsules",
      price: 11.50,
      image: "https://images.unsplash.com/photo-1603665270146-bbdfd8a2d6b0?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
      category: "digestion"
    }
  ]);

  const addToCart = () => {
    setCartItems(cartItems + 1);
  };

  return (
    <div className="medicines-page">
      <div className="medicines-header">
        <h2>Plant-Based Medicines</h2>
        <p>Discover our selection of natural remedies for holistic health</p>
      </div>

      <div className="medicines-grid">
        {medicines.map((medicine) => (
          <div key={medicine.id} className="medicine-card">
            <div className="medicine-image">
              <img src={medicine.image} alt={medicine.name} />
            </div>
            <div className="medicine-info">
              <h3>{medicine.name}</h3>
              <p className="medicine-description">{medicine.description}</p>
              <div className="medicine-footer">
                <span className="medicine-price">${medicine.price.toFixed(2)}</span>
                <button className="add-to-cart-btn" onClick={addToCart}>
                  <i className="fas fa-cart-plus"></i> Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Medicines;