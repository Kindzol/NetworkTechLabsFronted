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

const Supplements: React.FC = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [priceFilter, setPriceFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [sortOption, setSortOption] = useState<string>("default");
  const [medicines, setMedicines] = useState<MedicineCard[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState<{ [key: number]: boolean }>({});


  const supplementsCategories = [
    "vitamins", 
    "minerals", 
    "herbal", 
    "protein",
    "probiotics"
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
          image: getsupplementImage(medicine.category),
          category: medicine.category.toLowerCase()
        }));
        
        setMedicines(transformedMedicines);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load supplements");
      } finally {
        setLoading(false);
      }
    };

    fetchMedicines();
  }, []);

  const getsupplementImage = (category: string): string => {
    const supplementMap: Record<string, string> = {
      vitamins: "🍊",
      minerals: "🪨",
      herbal: "🌿",
      protein: "💪",
      probiotics: "🦠"
    };
    
    return supplementMap[category.toLowerCase()] || "✨";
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

  if (loading) return <div>Loading supplements...</div>;
  if (error) return <div className="error-message">{error}</div>;

  const filteredSupplements = medicines.filter(medicine => 
    supplementsCategories.includes(medicine.category.toLowerCase())
  ).filter(medicine => {
    const matchesPrice = 
      priceFilter === "all" || 
      (priceFilter === "under15" && medicine.price < 15) ||
      (priceFilter === "15to25" && medicine.price >= 15 && medicine.price <= 25) ||
      (priceFilter === "over25" && medicine.price > 25);
    
    return matchesPrice;
  });

  const sortedSupplements = [...filteredSupplements].sort((a, b) => {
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
        <h2>Natural Supplements</h2>
        <p>Discover our organic and eco-friendly supplements</p>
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
        {sortedSupplements.map((supplement) => (
          <div 
            key={supplement.id} 
            className="medicine-card"
            onClick={() => handleMedicineClick(supplement.id)}
          >
            <div className="medicine-emoji">
              <span className="emoji">{supplement.image}</span>
              <span className="medicine-category">{supplement.category}</span>
            </div>
            <div className="medicine-info">
              <h3>{supplement.name}</h3>
              <p className="medicine-description">{supplement.description}</p>
              <div className="medicine-footer">
                <span className="medicine-price">{supplement.price.toFixed(2)} zł</span>
                <button 
                  className="add-to-cart-btn" 
                  onClick={(e) => handleAddToCart(e, supplement)}
                >
                  <i className="fas fa-cart-plus"></i> Add
                </button>
              </div>
              {showSuccess[supplement.id] && (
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

export default Supplements;