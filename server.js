const express = require("express");
const fetch = require("node-fetch");
const app = express();

app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.json({ status: "MCP server running!" });
});

// MCP endpoint (Google Maps relay)
app.post("/mcp", async (req, res) => {
  const { query } = req.body;
  const apiKey = process.env.GOOGLE_MAPS_KEY;

  if (!query) {
    return res.status(400).json({ error: "Missing query" });
  }

  const url = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(
    query
  )}&key=${apiKey}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    res.json({ data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`MCP Server running on port ${PORT}`));
