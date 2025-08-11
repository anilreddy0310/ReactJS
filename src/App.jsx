import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar"; // ✅ correct path
import UserList from "./Components/usersList";
import UserDetails from "./pages/UserDetails";
import Favorites from "./pages/Favorites";

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<UserList />} />
        <Route path="/user/:id" element={<UserDetails />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
    </>
  );
};

export default App;
