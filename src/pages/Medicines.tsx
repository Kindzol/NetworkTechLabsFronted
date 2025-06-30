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

const Medicines: React.FC = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [priceFilter, setPriceFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [sortOption, setSortOption] = useState<string>("default");
  const [medicines, setMedicines] = useState<MedicineCard[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState<{ [key: number]: boolean }>({});

  const cosmeticCategories = [
  "cream", 
  "serum", 
  "shampoo", 
  "lotion",
  "mask"
];

  const supplementCategories = [
    "vitamins",
    "minerals",
    "herbal",
    "protein",
    "probiotics"
  ];

  const oilCategories = [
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
          image: getMedicineImage(medicine.category),
          category: medicine.category.toLowerCase()
        }));
        
        setMedicines(transformedMedicines);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load medicines");
      } finally {
        setLoading(false);
      }
    };

    fetchMedicines();
  }, []);

  const getMedicineImage = (category: string): string => {
    const categoryMap: Record<string, string> = {
      immune: "🛡️",
      sleep: "🌙",
      pain: "🔥",
      detox: "🍃",
      digestion: "🌿",
      antidiabetic: "🩸",        
      antimalarial: "🦟", 
      antimicrobial: "🧫",  
      cardiac: "❤️",      
      painkiller: "💊",
      brain: "🧠",
      energy: "⚡",
      vision: "👁️",
      bones: "🦴",
      antiviral: "🦠"
    };
    
    return categoryMap[category.toLowerCase()] || "💊";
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

  if (loading) {
    return <div>Loading medicines...</div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  const filteredMedicines = medicines.filter(medicine => {
    const isNotCosmetic = !cosmeticCategories.includes(medicine.category.toLowerCase());
    const isNotSupplement = !supplementCategories.includes(medicine.category.toLowerCase());
    const isNotOil = !oilCategories.includes(medicine.category.toLowerCase());

    const matchesPrice = 
      priceFilter === "all" || 
      (priceFilter === "under15" && medicine.price < 15) ||
      (priceFilter === "15to25" && medicine.price >= 15 && medicine.price <= 25) ||
      (priceFilter === "over25" && medicine.price > 25);

    const matchesCategory = 
      categoryFilter === "all" || 
      medicine.category === categoryFilter;

    return isNotCosmetic && isNotSupplement && isNotOil && matchesPrice && matchesCategory;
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

  const categories = Array.from(new Set(medicines
  .filter(medicine => !cosmeticCategories.includes(medicine.category.toLowerCase()))
  .map(m => m.category)
));

  const formatPrice = (price: number) => {
    return `${price.toFixed(2)} zł`;
  };

  return (
    <div className="medicines-page">
      <div className="medicines-header">
        <h2>Pharmaceutical Medicines</h2>
        <p>Discover our carefully curated selection of natural and plant-based remedies</p>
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
          <div 
            key={medicine.id} 
            className="medicine-card"
            onClick={() => handleMedicineClick(medicine.id)}
          >
            <div className="medicine-emoji">
              <span className="emoji">{medicine.image}</span>
              <span className="medicine-category">{medicine.category}</span>
            </div>
            <div className="medicine-info">
              <h3>{medicine.name}</h3>
              <p className="medicine-description">{medicine.description}</p>
              <div className="medicine-footer">
                <span className="medicine-price">{formatPrice(medicine.price)}</span>
                <button 
                  className="add-to-cart-btn" 
                  onClick={(e) => handleAddToCart(e, medicine)}
                >
                  <i className="fas fa-cart-plus"></i> Add
                </button>
              </div>
              {showSuccess[medicine.id] && (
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

export default Medicines;