import React from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button, Container } from "@mui/material";
import ShortenerPage from "./pages/UrlShortenerPage";
import StatsPage from "./pages/StatsPage";

export default function App() {
  const location = useLocation();
  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            URL Shortener
          </Typography>
          <Button color="inherit" component={Link} to="/" disabled={location.pathname === "/"}>
            Shorten
          </Button>
          <Button color="inherit" component={Link} to="/stats" disabled={location.pathname === "/stats"}>
            Statistics
          </Button>
        </Toolbar>
      </AppBar>
      <Container sx={{ mt: 4 }}>
        <Routes>
          <Route path="/" element={<ShortenerPage />} />
          <Route path="/stats" element={<StatsPage />} />
        </Routes>
      </Container>
    </>
  );
}