import { AppBar, Toolbar, Typography, IconButton, Button } from "@mui/material";
import { Brightness4, Brightness7, Favorite, People } from "@mui/icons-material";
import { useTheme } from "../context/ThemeContext";
import { Link } from "react-router-dom";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          <Button component={Link} to="/" color="inherit" startIcon={<People />}>
            Users
          </Button>
          <Button component={Link} to="/favorites" color="inherit" startIcon={<Favorite />}>
            Favorites
          </Button>
        </Typography>

        <IconButton onClick={toggleTheme} color="inherit">
          {theme === "light" ? <Brightness4 /> : <Brightness7 />}
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;