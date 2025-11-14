import express from "express";
import axios from "axios";
import cors from "cors";

const app = express();
app.use(cors());

app.get("/", (req, res) => {
  res.json({ status: "ok" });
});

// Example API route
app.get("/price", async (req, res) => {
  try {
    const price = "1234"; // Replace with scraper logic
    res.json({ price });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch price" });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log("Backend running on port " + PORT);
});
