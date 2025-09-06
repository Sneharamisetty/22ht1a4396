import React from "react";
import { List, ListItem, ListItemText, IconButton, Divider, Typography, Button } from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import DeleteIcon from "@mui/icons-material/Delete";

export default function UrlList({ items = [], onClear }) {
  if (!items || items.length === 0) {
    return <Typography variant="body2">No shortened URLs yet.</Typography>;
  }

  return (
    <>
      <List dense>
        {items.map((it, idx) => (
          <React.Fragment key={it.shortId || idx}>
            <ListItem
              secondaryAction={
                <>
                  <IconButton
                    edge="end"
                    aria-label="open"
                    onClick={() => {
                      const url = it.shortUrl || it.shortened || it.url;
                      if (url) window.open(url, "_blank");
                    }}
                  >
                    <OpenInNewIcon />
                  </IconButton>
                </>
              }
            >
              <ListItemText
                primary={
                  <>
                    <Typography variant="subtitle2" component="span">
                      {it.shortUrl || it.shortened || it.code || "—"}
                    </Typography>
                  </>
                }
                secondary={
                  <>
                    <div>Original: {it.originalUrl || it.source || "—"}</div>
                    <div>
                      Created: {it.createdAt ? new Date(it.createdAt).toLocaleString() : "N/A"} | Expiry:{" "}
                      {it.expiresAt ? new Date(it.expiresAt).toLocaleString() : "Never"}
                    </div>
                    <div>Clicks: {it.clicks ?? it.clickCount ?? 0}</div>
                  </>
                }
              />
            </ListItem>
            <Divider component="li" />
          </React.Fragment>
        ))}
      </List>

      <Button variant="text" startIcon={<DeleteIcon />} onClick={onClear} sx={{ mt: 1 }}>
        Clear all
      </Button>
    </>
  );
}