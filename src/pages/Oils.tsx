import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Medicines.css";
import { getAllMedicines } from "../services/MedicineService";
import { isAuthenticated } from "services/authService";
import { useCart } from "contexts/CartContext";

interface MedicineCard {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

const Oils: React.FC = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [priceFilter, setPriceFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [sortOption, setSortOption] = useState<string>("default");
  const [medicines, setMedicines] = useState<MedicineCard[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState<{ [key: number]: boolean }>({});


  const oilsCategories = [
    "carrier oils", 
    "essential oils", 
    "therapeutic oils", 
    "hair oils",
    "medicated oils"
  ];
  
  useEffect(() => {
    if (!isAuthenticated()) {
      setError("Please log in to view medicines");
      setLoading(false);
      return;
    }

    const fetchMedicines = async () => {
      try {
        const data = await getAllMedicines();
        
        const transformedMedicines = data.map(medicine => ({
          id: medicine.id,
          name: medicine.name,
          description: medicine.description || `${medicine.dosageForm}, ${medicine.strength}`,
          price: medicine.price,
          image: getoilImage(medicine.category),
          category: medicine.category.toLowerCase()
        }));
        
        setMedicines(transformedMedicines);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load oils");
      } finally {
        setLoading(false);
      }
    };

    fetchMedicines();
  }, []);

  const getoilImage = (category: string): string => {
    const oilMap: Record<string, string> = {
      "carrier oils": "🌰",
      "essential oils": "🌸",
      "therapeutic oils": "🌿",
      "hair oils": "🌺",
      "medicated oils": "🍃"
    };
    
    return oilMap[category.toLowerCase()] || "✨";
  };

  const handleMedicineClick = (id: number) => {
    navigate(`/medicines/${id}`);
  };

  const handleAddToCart = (e: React.MouseEvent, medicine: MedicineCard) => {
    e.stopPropagation();
    
    addToCart({
      id: medicine.id,
      name: medicine.name,
      price: medicine.price,
      image: medicine.image,
      category: undefined
    });

    setShowSuccess(prev => ({ ...prev, [medicine.id]: true }));
    
    setTimeout(() => {
      setShowSuccess(prev => ({ ...prev, [medicine.id]: false }));
    }, 3000);
  };

  if (loading) return <div>Loading oils...</div>;
  if (error) return <div className="error-message">{error}</div>;

  const filteredoils = medicines.filter(medicine => 
    oilsCategories.includes(medicine.category.toLowerCase())
  ).filter(medicine => {
    const matchesPrice = 
      priceFilter === "all" || 
      (priceFilter === "under15" && medicine.price < 15) ||
      (priceFilter === "15to25" && medicine.price >= 15 && medicine.price <= 25) ||
      (priceFilter === "over25" && medicine.price > 25);
    
    return matchesPrice;
  });

  const sortedoils = [...filteredoils].sort((a, b) => {
    switch (sortOption) {
      case "priceAsc": return a.price - b.price;
      case "priceDesc": return b.price - a.price;
      case "nameAsc": return a.name.localeCompare(b.name);
      case "nameDesc": return b.name.localeCompare(a.name);
      default: return 0;
    }
  });

  return (
    <div className="medicines-page">
      <div className="medicines-header">
        <h2>Natural oils</h2>
        <p>Explore our selection of natural oils for wellness, beauty, and everyday care.</p>
      </div>

      <div className="medicines-filters">
        <div className="filter-group">
          <label>Price:</label>
          <select value={priceFilter} onChange={(e) => setPriceFilter(e.target.value)}>
            <option value="all">All Prices</option>
            <option value="under15">Under 15 zł</option>
            <option value="15to25">15 zł - 25 zł</option>
            <option value="over25">Over 25 zł</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Sort by:</label>
          <select value={sortOption} onChange={(e) => setSortOption(e.target.value)}>
            <option value="default">Default</option>
            <option value="priceAsc">Price: Low to High</option>
            <option value="priceDesc">Price: High to Low</option>
            <option value="nameAsc">Name: A-Z</option>
            <option value="nameDesc">Name: Z-A</option>
          </select>
        </div>
      </div>

      <div className="medicines-grid">
        {sortedoils.map((oil) => (
          <div 
            key={oil.id} 
            className="medicine-card"
            onClick={() => handleMedicineClick(oil.id)}
          >
            <div className="medicine-emoji">
              <span className="emoji">{oil.image}</span>
              <span className="medicine-category">{oil.category}</span>
            </div>
            <div className="medicine-info">
              <h3>{oil.name}</h3>
              <p className="medicine-description">{oil.description}</p>
              <div className="medicine-footer">
                <span className="medicine-price">{oil.price.toFixed(2)} zł</span>
                <button 
                  className="add-to-cart-btn" 
                  onClick={(e) => handleAddToCart(e, oil)}
                >
                  <i className="fas fa-cart-plus"></i> Add
                </button>
              </div>
              {showSuccess[oil.id] && (
                <div className="success-message">
                  <div className="success-icon">✓</div>
                  <p>Added to cart!</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Oils;