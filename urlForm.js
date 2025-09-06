import React, { useState } from "react";
import { Box, TextField, IconButton, Grid, Button, Tooltip } from "@mui/material";
import { AddCircleOutline, RemoveCircleOutline } from "@mui/icons-material";
import { isValidUrl, clampMaxUrls } from "../utils/validators";

export default function UrlForm({ onSubmit, loading }) {
  const [inputs, setInputs] = useState([{ originalUrl: "", expiryMinutes: "" }]);
  const [errors, setErrors] = useState({});

  const max = 5;

  const handleChange = (idx, field, value) => {
    const next = inputs.slice();
    next[idx] = { ...next[idx], [field]: value };
    setInputs(next);
  };

  const addField = () => {
    if (inputs.length >= max) return;
    setInputs([...inputs, { originalUrl: "", expiryMinutes: "" }]);
  };

  const removeField = (idx) => {
    const next = inputs.filter((_, i) => i !== idx);
    setInputs(next.length ? next : [{ originalUrl: "", expiryMinutes: "" }]);
  };

  const validate = () => {
    const errs = {};
    const trimmed = clampMaxUrls(inputs, max);
    trimmed.forEach((item, i) => {
      if (!item.originalUrl || !isValidUrl(item.originalUrl)) {
        errs[i] = "Enter a valid URL";
      } else if (item.expiryMinutes && isNaN(Number(item.expiryMinutes))) {
        errs[i] = "Expiry must be a number (minutes)";
      }
    });
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const payload = clampMaxUrls(inputs, max).map((it) => ({
      originalUrl: it.originalUrl.trim(),
      expiryMinutes: it.expiryMinutes ? Number(it.expiryMinutes) : undefined,
    }));
    onSubmit(payload);
    // keep fields but clear values
    setInputs([{ originalUrl: "", expiryMinutes: "" }]);
  };

  return (
    <Box component="form" onSubmit={submit}>
      {inputs.map((it, idx) => (
        <Grid container spacing={1} alignItems="center" key={idx} sx={{ mb: 1 }}>
          <Grid item xs={12} sm={8}>
            <TextField fullWid
              label={URLREACT_APP_API_URL=http://localhost:3000 ${idx + 1}
              value={it.originalUrl}
              onChange={(e) => handleChange(idx, "originalUrl", e.target.value)}
              error={!!errors[idx]}
              helperText={errors[idx] || ""}
              placeholder="https:REACT_APP_API_URL=http://localhost:3000AIzaSyC_AP0dEmY9F9po-TF2qSd8p9IUTM8soVA
              size="small"
               />
          </Grid>
          <Grid item xs={8} sm={3}>
            <TextField
              fullWidth
              label="Expiry (mins) - optional"
              value={it.expiryMinutes}
              onChange={(e) => handleChange(idx, "expiryMinutes", e.target.value)}
              size="small"
              placeholder="e.g., 60"
            />
          </Grid>
          <Grid item xs={4} sm={1}>
            <Tooltip title="Remove">
              <IconButton onClick={() => removeField(idx)} size="large">
                <RemoveCircleOutline />
              </IconButton>
            </Tooltip>
          </Grid>
        </Grid>
      ))}

      <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
        <Button
          startIcon={<AddCircleOutline />}
          onClick={addField}
          disabled={inputs.length >= max}
          variant="outlined"
          size="small"
        >
          Add
        </Button>

        <Button type="submit" variant="contained" disabled={loading}>
          {loading ? "Processing..." : "Shorten"}
        </Button>
      </Box>
    </Box>
  );
}