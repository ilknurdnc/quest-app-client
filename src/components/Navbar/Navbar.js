import React from "react";
import { Link } from "react-router-dom";
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';

function Navbar() {
  const userId = 1;

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>

          {/* SOL TARAF */}
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            sx={{ mr: 1 }}
          >
            <MenuIcon />
          </IconButton>

          <Typography variant="h6">
            <Link
              to="/"
              style={{ textDecoration: "none", color: "inherit" }}
            >
              Home
            </Link>
          </Typography>

          {/* BOŞLUK → SAĞA İTER */}
          <Box sx={{ flexGrow: 1 }} />

          {/* SAĞ TARAF */}
          <Button color="inherit">
            <Link
              to={`/users/${userId}`}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              User
            </Link>
          </Button>

        </Toolbar>
      </AppBar>
    </Box>
  );
}

export default Navbar;
