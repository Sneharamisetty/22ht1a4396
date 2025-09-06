import React, { useState, useEffect } from "react";
import { Grid, Card, CardContent, Typography, Button, Snackbar, Alert } from "@mui/material";
import UrlForm from "../components/UrlForm";
import UrlList from "../components/UrlList";
import { shortenUrls } from "../services/api";

const STORAGE_KEY = "shortenedUrls";

export default function ShortenerPage() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [snack, setSnack] = useState(null);

  useEffect(() => {
    // load local results (fallback if backend not returning history)
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setResults(JSON.parse(saved));
  }, []);

  const handleShorten = async (items) => {
    // items: [{ originalUrl, expiryMinutes }]
    console.log("[UI] shorten request", items);
    setLoading(true);
    try {
      // call backend
      const payload = { urls: items };
      const res = await shortenUrls(payload); // expected to return array of shortened items
      // if backend returns data array:
      const newItems = Array.isArray(res) ? res : res.data || [];
      const merged = [...newItems, ...results].slice(0, 100); // keep recent first
      setResults(merged);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
      setSnack({ severity: "success", message: "Shortened successfully" });
    } catch (err) {
      console.error("[UI] shorten error", err);
      setSnack({ severity: "error", message: err?.response?.data?.message || "Shorten failed" });
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setResults([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Shorten URLs
            </Typography>
            <UrlForm onSubmit={handleShorten} loading={loading} />
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={6}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Results
            </Typography>
            <UrlList items={results} onClear={handleClear} />
          </CardContent>
        </Card>
      </Grid>

      <Snackbar
        open={!!snack}
        autoHideDuration={4000}
        onClose={() => setSnack(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        {snack && <Alert severity={snack.severity}>{snack.message}</Alert>}
      </Snackbar>
    </Grid>
  );
}