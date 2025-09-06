import React, { useState, useEffect } from "react";
import { Card, CardContent, Typography, CircularProgress, Grid } from "@mui/material";
import { fetchStats } from "../services/api";
import StatsTable from "../components/StatsTable";

export default function StatsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await fetchStats();
        // expect array
        setData(Array.isArray(res) ? res : res.data || []);
      } catch (err) {
        console.error("[StatsPage] fetch error", err);
        setError(err?.message || "Failed to fetch stats");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          URL Statistics
        </Typography>

        {loading && <CircularProgress />}

        {error && <Typography color="error">{error}</Typography>}

        {!loading && !error && <StatsTable rows={data || []} />}
      </CardContent>
    </Card>
  );
}