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
  const [priceFilter, setPriceFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [sortOption, setSortOption] = useState<string>("default");

  const [medicines] = useState<Medicine[]>([
    {
    "id": 1,
    "name": "Echimed",
    "description": "Immune system support, 50ml",
    "price": 12.99,
    "image": "🛡️",
    "category": "immune"
  },
  {
    "id": 2,
    "name": "Valmed",
    "description": "Natural sleep aid, 60 capsules",
    "price": 15.50,
    "image": "🌙",
    "category": "sleep"
  },
  {
    "id": 3,
    "name": "Turmagin",
    "description": "Anti-inflammatory, 90 capsules",
    "price": 18.75,
    "image": "🔥",
    "category": "pain"
  },
  {
    "id": 4,
    "name": "Hepasil",
    "description": "Liver support, 30ml",
    "price": 14.25,
    "image": "🍃",
    "category": "detox"
  },
  {
    "id": 5,
    "name": "Moodex",
    "description": "Mood support, 60 tablets",
    "price": 16.99,
    "image": "😊",
    "category": "mood"
  },
  {
    "id": 6,
    "name": "Digesol",
    "description": "Digestive support, 30 capsules",
    "price": 11.50,
    "image": "🌿",
    "category": "digestion"
  },
    {
    "id": 7,
    "name": "Apap",
    "description": "Pain relief tablets, 20 tablets",
    "price": 6.99,
    "image": "💊",
    "category": "pain"
  },
  {
    "id": 8,
    "name": "Dormex",
    "description": "Sleep aid, 10 softgels",
    "price": 8.50,
    "image": "🌙",
    "category": "sleep"
  },
  {
    "id": 9,
    "name": "Immunix",
    "description": "Immune support, 60 capsules",
    "price": 13.25,
    "image": "🛡️",
    "category": "immune"
  },
  {
    "id": 10,
    "name": "Laxorin",
    "description": "Gentle laxative, 30 tablets",
    "price": 7.40,
    "image": "🍃",
    "category": "digestion"
  },
  {
    "id": 11,
    "name": "Detoxin",
    "description": "Full body cleanse, 100ml",
    "price": 19.99,
    "image": "🧼",
    "category": "detox"
  },
  {
    "id": 12,
    "name": "Zenvita",
    "description": "Mood balancing formula, 60 capsules",
    "price": 17.00,
    "image": "😊",
    "category": "mood"
  },
  {
    "id": 13,
    "name": "Gastrimint",
    "description": "Stomach relief, 20 capsules",
    "price": 9.20,
    "image": "🌿",
    "category": "digestion"
  },
  {
    "id": 14,
    "name": "Flexadol",
    "description": "Joint health support, 90 tablets",
    "price": 21.50,
    "image": "🦴",
    "category": "pain"
  },
  {
    "id": 15,
    "name": "Relaxon",
    "description": "Anti-stress drops, 25ml",
    "price": 12.30,
    "image": "🧘",
    "category": "mood"
  },
  {
    "id": 16,
    "name": "Broncovit",
    "description": "Cough relief syrup, 100ml",
    "price": 10.75,
    "image": "🤧",
    "category": "immune"
  },
  {
    "id": 17,
    "name": "Neurogen",
    "description": "Nerve support complex, 60 capsules",
    "price": 22.00,
    "image": "🧠",
    "category": "mood"
  },
  {
    "id": 18,
    "name": "Cardiozen",
    "description": "Heart health formula, 30 tablets",
    "price": 18.49,
    "image": "❤️",
    "category": "detox"
  },
  {
    "id": 19,
    "name": "Sorexin",
    "description": "Throat spray, 30ml",
    "price": 8.99,
    "image": "🗣️",
    "category": "immune"
  },
  {
    "id": 20,
    "name": "Lipidol",
    "description": "Cholesterol balance, 90 capsules",
    "price": 20.00,
    "image": "🩸",
    "category": "detox"
  },
  {
    "id": 21,
    "name": "Glucorin",
    "description": "Blood sugar support, 60 capsules",
    "price": 19.75,
    "image": "🍬",
    "category": "detox"
  },
  {
    "id": 22,
    "name": "Allerclear",
    "description": "Allergy relief, 30 tablets",
    "price": 14.99,
    "image": "🌸",
    "category": "immune"
  },
  {
    "id": 23,
    "name": "Visionix",
    "description": "Eye health supplement, 60 capsules",
    "price": 16.20,
    "image": "👁️",
    "category": "detox"
  },
  {
    "id": 24,
    "name": "Calmex",
    "description": "Anxiety relief, 30 capsules",
    "price": 15.50,
    "image": "😌",
    "category": "mood"
  },
  {
    "id": 25,
    "name": "Coughnil",
    "description": "Dry cough relief, 100ml",
    "price": 11.30,
    "image": "🌬️",
    "category": "immune"
  }
  ]);

  const addToCart = () => {
    setCartItems(cartItems + 1);
  };

  const filteredMedicines = medicines.filter(medicine => {
    const matchesPrice = 
      priceFilter === "all" || 
      (priceFilter === "under15" && medicine.price < 15) ||
      (priceFilter === "15to25" && medicine.price >= 15 && medicine.price <= 25) ||
      (priceFilter === "over25" && medicine.price > 25);
    
    const matchesCategory = 
      categoryFilter === "all" || 
      medicine.category === categoryFilter;
    
    return matchesPrice && matchesCategory;
  });

  const sortedMedicines = [...filteredMedicines].sort((a, b) => {
    switch (sortOption) {
      case "priceAsc":
        return a.price - b.price;
      case "priceDesc":
        return b.price - a.price;
      case "nameAsc":
        return a.name.localeCompare(b.name);
      case "nameDesc":
        return b.name.localeCompare(a.name);
      default:
        return 0;
    }
  });

  const categories = Array.from(new Set(medicines.map(m => m.category)));

  const formatPrice = (price: number) => {
    return `${price.toFixed(2)} zł`;
  };

  return (
    <div className="medicines-page">
      <div className="medicines-header">
        <h2>Pharmaceutical Medicines</h2>
        <p>Browse our selection of prescription and OTC medications</p>
      </div>

      <div className="medicines-filters">
        <div className="filter-group">
          <label>Price:</label>
          <select 
            value={priceFilter} 
            onChange={(e) => setPriceFilter(e.target.value)}
          >
            <option value="all">All Prices</option>
            <option value="under15">Under 15 zł</option>
            <option value="15to25">15 zł - 25 zł</option>
            <option value="over25">Over 25 zł</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Category:</label>
          <select 
            value={categoryFilter} 
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="all">All Categories</option>
            {categories.map(category => (
              <option key={category} value={category}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Sort by:</label>
          <select 
            value={sortOption} 
            onChange={(e) => setSortOption(e.target.value)}
          >
            <option value="default">Default</option>
            <option value="priceAsc">Price: Low to High</option>
            <option value="priceDesc">Price: High to Low</option>
            <option value="nameAsc">Name: A-Z</option>
            <option value="nameDesc">Name: Z-A</option>
          </select>
        </div>
      </div>

      <div className="medicines-grid">
        {sortedMedicines.map((medicine) => (
          <div key={medicine.id} className="medicine-card">
            <div className="medicine-emoji">
              <span className="emoji">{medicine.image}</span>
              <span className="medicine-category">{medicine.category}</span>
            </div>
            <div className="medicine-info">
              <h3>{medicine.name}</h3>
              <p className="medicine-description">{medicine.description}</p>
              <div className="medicine-footer">
                <span className="medicine-price">{formatPrice(medicine.price)}</span>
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