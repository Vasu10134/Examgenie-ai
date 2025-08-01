const API_BASE_URL = 'https://examgenie-backend.onrender.com/api';

export interface Department {
  _id: string;
  name: string;
  description: string;
  totalCategory: number;
  category: string[];
  createdAt: string;
  updatedAt: string;
}

export const fetchDepartments = async (): Promise<Department[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/departments`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching departments:', error);
    throw error;
  }
};