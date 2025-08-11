// userAPI.js
import axios from "axios";

const API_URL = "https://randomuser.me/api/?results=100";

export const fetchUsers = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data.results; // axios auto-parses JSON
  } catch (error) {
    console.error("Failed to fetch users:", error);
    return [];
  }
};
