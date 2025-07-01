import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getMedicineById } from "../services/MedicineService";
import { Medicine } from "../services/MedicineService";
import { useCart } from "../contexts/CartContext";
import "./MedicineDetails.css";
import { FaArrowLeft, FaCartPlus} from "react-icons/fa6";

const MedicineDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [medicine, setMedicine] = React.useState<Medicine | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  const { addToCart } = useCart();

  const ArrowIcon = FaArrowLeft as unknown as React.FC;
  const CartIcon = FaCartPlus as unknown as React.FC;

  React.useEffect(() => {
    const fetchMedicine = async () => {
      try {
        if (!id) return;
        const data = await getMedicineById(parseInt(id));
        setMedicine(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load medicine");
      } finally {
        setLoading(false);
      }
    };

    fetchMedicine();
  }, [id]);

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
      antiviral: "🦠",
      vitamins: "🍊",
      minerals: "🪨",
      herbal: "🌿",
      protein: "💪",
      probiotics: "🦠",
      "carrier oils": "🌰",
      "essential oils": "🌸",
      "therapeutic oils": "🌿",
      "hair oils": "🌺",
      "medicated oils": "🍃",
      cream: "🧴",
      serum: "💧",
      shampoo: "🧼",
      lotion: "🌸",
      mask: "🧖‍♀️"
    };
    return categoryMap[category.toLowerCase()] || "💊";
  };

  const handleAddToCart = () => {
  if (medicine) {
    const cartItem = {
      id: medicine.id,
      name: medicine.name,
      price: medicine.price,
      image: getMedicineImage(medicine.category),
      category: medicine.category.toLowerCase()
    };

    for (let i = 0; i < quantity; i++) {
      addToCart(cartItem);
    }

    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  }
};

  const handleGoBack = () => {
    navigate(-1);
  };

  const increaseQuantity = () => {
    setQuantity(prev => prev + 1);
  };

  const decreaseQuantity = () => {
    setQuantity(prev => (prev > 1 ? prev - 1 : 1));
  };

  if (loading) return <div className="medicine-details-page2">Loading...</div>;
  if (error) return <div className="medicine-details-page2 error">{error}</div>;
  if (!medicine) return <div className="medicine-details-page2">Medicine not found</div>;

  return (
    <div className="medicine-details-page2">
      <button 
        onClick={handleGoBack}
        className="back-button2"
      >
        <ArrowIcon /> Back to shopping
      </button>
      
      <div className="medicine-header2">
        <div className="medicine-image-container2">
          <div className="medicine-image2">
            {getMedicineImage(medicine.category)}
          </div>
        </div>
        
        <div className="medicine-basic-info2">
          <h1 className="medicine-name2">{medicine.name}</h1>
          <p className="medicine-description2">{medicine.description}</p>
          <div className="medicine-price2">{medicine.price.toFixed(2)} zł</div>
          
          <div className="add-to-cart-section2">
            <div className="quantity-selector2">
              <label htmlFor="quantity">Quantity:</label>
              <div className="quantity-controls">

                <input
                  id="quantity"
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="quantity-input2"
                />
              </div>
            </div>
            
            <button 
              className="add-to-cart-btn2"
              onClick={handleAddToCart}
            >
              <CartIcon /> Add to Cart
            </button>

            {showSuccess && (
              <div className="success-message">
                <div className="success-icon">✓</div>
                <p>Successfully added to cart!</p>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <div className="medicine-details-grid2">
        <div className="details-section2">
          <h2 className="details-title2">Details About Medicine</h2>
          <div className="details-list2">
            <div className="detail-item2">
              <span className="detail-label2">CATEGORY</span>
              <span className="detail-value2">{medicine.category}</span>
            </div>
            <div className="detail-item2">
              <span className="detail-label2">DOSAGE FORM</span>
              <span className="detail-value2">{medicine.dosageForm}</span>
            </div>
            <div className="detail-item2">
              <span className="detail-label2">INGREDIENTS</span>
              <span className="detail-value2">{medicine.ingredients}</span>
            </div>
            <div className="detail-item2">
              <span className="detail-label2">STRENGTH</span>
              <span className="detail-value2">{medicine.strength}</span>
            </div>
            <div className="detail-item2">
              <span className="detail-label2">EXPIRATION DATE</span>
              <span className="detail-value2">{medicine.expirationDate}</span>
            </div>
          </div>
        </div>
        
        <div className="details-section2">
          <h2 className="details-title2">Additional Information</h2>
          <div className="details-list2">
            <div className="detail-item2">
              <span className="detail-label2">SERIAL NUMBER</span>
              <span className="detail-value2">{medicine.serialNumber}</span>
            </div>
            <div className="detail-item2">
              <span className="detail-label2">MANUFACTURER</span>
              <span className="detail-value2">{medicine.manufacturer}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MedicineDetails;