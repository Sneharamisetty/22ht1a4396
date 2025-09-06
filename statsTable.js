import React from "react";
import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  TableContainer,
  Typography,
  Collapse,
  IconButton,
  Box,
} from "@mui/material";
import KeyboardArrowUp from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDown from "@mui/icons-material/KeyboardArrowDown";

function Row({ row }) {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <TableRow>
        <TableCell>
          <IconButton size="small" onClick={() => setOpen((s) => !s)}>
            {open ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
          </IconButton>
        </TableCell>
        <TableCell>{row.shortUrl || row.code || "—"}</TableCell>
        <TableCell>{row.originalUrl || row.source || "—"}</TableCell>
        <TableCell>{row.clicks ?? row.clickCount ?? 0}</TableCell>
        <TableCell>{row.createdAt ? new Date(row.createdAt).toLocaleString() : "—"}</TableCell>
        <TableCell>{row.expiresAt ? new Date(row.expiresAt).toLocaleString() : "Never"}</TableCell>
      </TableRow>
      <TableRow>
        <TableCell colSpan={6} sx={{ p: 0, border: 0 }}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ p: 2 }}>
              <Typography variant="subtitle2">Click events (most recent first)</Typography>
              {row.clicksDetail && row.clicksDetail.length ? (
                <ul>
                  {row.clicksDetail.map((c, i) => (
                    <li key={i}>
                      {c.ts ? new Date(c.ts).toLocaleString() : "—"} — {c.referrer || "direct"} — {c.ip || "ip N/A"}
                    </li>
                  ))}
                </ul>
              ) : (
                <Typography variant="body2">No click details available</Typography>
              )}
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
}

export default function StatsTable({ rows = [] }) {
  if (!rows.length) return <Typography>No stats available.</Typography>;

  return (
    <TableContainer component={Paper}>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell />
            <TableCell>Short URL</TableCell>
            <TableCell>Original URL</TableCell>
            <TableCell>Clicks</TableCell>
            <TableCell>Created At</TableCell>
            <TableCell>Expires At</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((r, idx) => (
            <Row key={r.shortId || r.id || idx} row={r} />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}