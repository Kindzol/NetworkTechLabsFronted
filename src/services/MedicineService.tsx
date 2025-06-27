import { getAuthToken } from "services/authService";

const API_BASE_URL = "http://localhost:8080/api";

export interface Medicine {
  id: number;
  serialNumber: string;
  name: string;
  category: string;
  manufacturer: string;
  description: string;
  expirationDate: string;
  dosageForm: string;
  strength: string;
  ingredients: string;
  price: number;
  image?: string;
}

export const getAllMedicines = async (): Promise<Medicine[]> => {
  const token = getAuthToken();
  
  const response = await fetch(`${API_BASE_URL}/medicines`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    }
  });

  if (!response.ok) {
    throw new Error("Failed to fetch medicines");
  }

  return response.json();
};

export const getMedicineById = async (id: number): Promise<Medicine> => {
  const token = getAuthToken();
  
  const response = await fetch(`${API_BASE_URL}/medicines/${id}`, {
    headers: {
      "Authorization": `Bearer ${token}`
    }
  });

  if (!response.ok) {
    throw new Error("Failed to fetch medicine");
  }

  return response.json();
};