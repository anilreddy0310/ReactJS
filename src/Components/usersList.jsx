import { useState, useEffect } from "react";
import useUsers from "../hooks/useUser";
import { useFavorites } from "../hooks/FavoritesContext";
import Loader from "./loader";
import SearchBar from "./Searchbar";
import Pagination from "./Pagination";
import SortToggle from "./SortToggle";
import Card from "./Card";
import UserDetailsModal from "../pages/UserDetails";
import ThemeToggle from "./ThemeToggle";

const USERS_PER_PAGE = 8;

const UserList = () => {
  const { users, loading } = useUsers();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortOrder, setSortOrder] = useState("asc");
  const [selectedUser, setSelectedUser] = useState(null);

  // Reset to page 1 when search term changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const filteredUsers = users.filter((user) => {
    const fullName = `${user.name.first} ${user.name.last}`.toLowerCase();
    const email = user.email.toLowerCase();
    return (
      fullName.includes(searchTerm.toLowerCase()) ||
      email.includes(searchTerm.toLowerCase())
    );
  });

  const sortedUsers = filteredUsers.sort((a, b) => {
    const nameA = `${a.name.first} ${a.name.last}`.toLowerCase();
    const nameB = `${b.name.first} ${b.name.last}`.toLowerCase();
    return sortOrder === "asc"
      ? nameA.localeCompare(nameB)
      : nameB.localeCompare(nameA);
  });

  const totalPages = Math.ceil(sortedUsers.length / USERS_PER_PAGE);
  const startIndex = (currentPage - 1) * USERS_PER_PAGE;
  const paginatedUsers = sortedUsers.slice(startIndex, startIndex + USERS_PER_PAGE);

  const toggleSort = () => {
    setSortOrder(prev => (prev === "asc" ? "desc" : "asc"));
  };

  if (loading) return <Loader />;

  return (
    <>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <SortToggle sortOrder={sortOrder} toggleSort={toggleSort} />
      <ThemeToggle/>
      
      {searchTerm && filteredUsers.length === 0 ? (
        <div style={{ textAlign: "center", padding: "40px", color: "#666" }}>
          <p>No users found matching "{searchTerm}"</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
          {paginatedUsers.map((user) => (
            <Card
              key={user.login.uuid}
              name={`${user.name.first} ${user.name.last}`}
              email={user.email}
              image={user.picture.medium}
              onClick={() => setSelectedUser(user)}
              isFavorite={isFavorite(user.login.uuid)}
              onFavoriteToggle={() => toggleFavorite(user)}
            />
          ))}
        </div>
      )}

      {totalPages > 1 && filteredUsers.length > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onNext={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
          onPrev={() => setCurrentPage((p) => Math.max(p - 1, 1))}
        />
      )}

      {selectedUser && (
        <UserDetailsModal user={selectedUser} onClose={() => setSelectedUser(null)} />
      )}
    </>
  );
};

export default UserList;
