import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Profile.css";
import { getAuthToken, logout } from "../services/authService";

const API_BASE_URL = "http://localhost:3000/api";

interface UserData {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    dateOfBirth: string;
    gender: string;
    street: string;
    buildingNumber: string;
    apartmentNumber: string;
    city: string;
    postalCode: string;
    country: string;
    additionalNotes: string;
}

const Profile: React.FC = () => {
    const navigate = useNavigate();
    const [userData, setUserData] = useState<UserData>({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        dateOfBirth: "",
        gender: "",
        street: "",
        buildingNumber: "",
        apartmentNumber: "",
        city: "",
        postalCode: "",
        country: "Poland",
        additionalNotes: ""
    });

    const authToken = getAuthToken();
    const userId = authToken ? extractUserIdFromToken(authToken) : null;
    const STORAGE_KEY = userId ? `userProfileData_${userId}` : '';

    function extractUserIdFromToken(token: string): string | null {
        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            return payload.userId || payload.sub || null;
        } catch (e) {
            console.error("Error parsing token:", e);
            return null;
        }
    }

    useEffect(() => {
        if (!authToken) {
            navigate('/login');
            return;
        }

        const savedData = localStorage.getItem(STORAGE_KEY);
        if (savedData) {
            setUserData(JSON.parse(savedData));
        }
    }, [authToken, navigate, STORAGE_KEY]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setUserData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (STORAGE_KEY) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
        }
        navigate(-1);
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (!authToken) {
        return <div>Redirecting to login...</div>;
    }

    return (
        <div className="profile-page">
            <div className="profile-header">
                <h2>My Profile</h2>
                <p>Manage your personal information and shipping details</p>
            </div>

            <form onSubmit={handleSubmit} className="profile-form">
                <div className="form-columns-container">
                    <div className="form-column">
                        <div className="form-section">
                            <h3>Personal Information</h3>
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="firstName">First Name*</label>
                                    <input
                                        type="text"
                                        id="firstName"
                                        name="firstName"
                                        value={userData.firstName}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="lastName">Last Name*</label>
                                    <input
                                        type="text"
                                        id="lastName"
                                        name="lastName"
                                        value={userData.lastName}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="email">Email Address*</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={userData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="phone">Phone Number*</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={userData.phone}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="dateOfBirth">Date of Birth</label>
                                    <input
                                        type="date"
                                        id="dateOfBirth"
                                        name="dateOfBirth"
                                        value={userData.dateOfBirth}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="gender">Gender</label>
                                    <select
                                        id="gender"
                                        name="gender"
                                        value={userData.gender}
                                        onChange={handleChange}
                                    >
                                        <option value="">Select</option>
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                        <option value="other">Other</option>
                                        <option value="prefer-not-to-say">Prefer not to say</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="form-column">
                        <div className="form-section">
                            <h3>Shipping Address</h3>
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="country">Country*</label>
                                    <select
                                        id="country"
                                        name="country"
                                        value={userData.country}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="Poland">Poland</option>
                                        <option value="Germany">Germany</option>
                                        <option value="France">France</option>
                                        <option value="United Kingdom">United Kingdom</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="city">City*</label>
                                    <input
                                        type="text"
                                        id="city"
                                        name="city"
                                        value={userData.city}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="street">Street*</label>
                                    <input
                                        type="text"
                                        id="street"
                                        name="street"
                                        value={userData.street}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="postalCode">Postal Code*</label>
                                    <input
                                        type="text"
                                        id="postalCode"
                                        name="postalCode"
                                        value={userData.postalCode}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="buildingNumber">Building Number*</label>
                                    <input
                                        type="text"
                                        id="buildingNumber"
                                        name="buildingNumber"
                                        value={userData.buildingNumber}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="apartmentNumber">Apartment Number</label>
                                    <input
                                        type="text"
                                        id="apartmentNumber"
                                        name="apartmentNumber"
                                        value={userData.apartmentNumber}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="form-section">
                            <h3>Additional Information</h3>
                            <div className="form-group">
                                <label htmlFor="additionalNotes">Notes for Delivery</label>
                                <textarea
                                    id="additionalNotes"
                                    name="additionalNotes"
                                    value={userData.additionalNotes}
                                    onChange={handleChange}
                                    rows={3}
                                    placeholder="Any special instructions for delivery..."
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="form-actions">
                    <button type="button" className="cancel-btn" onClick={() => navigate(-1)}>
                        Cancel
                    </button>
                    <button type="submit" className="save-btn">
                        Save Changes
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Profile;