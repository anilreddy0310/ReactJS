// hooks/useUsers.js
import { useState, useEffect } from "react";
import { fetchUsers } from "../API_Call/user-api";

const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUsers = async () => {
      setLoading(true);
      const data = await fetchUsers();
      setUsers(data);
      setTimeout(() => setLoading(false), 1000); 
    };
    getUsers();
  }, []);
 
  return { users, loading };
};

export default useUsers;
