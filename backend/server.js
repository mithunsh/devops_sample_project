const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/", (req, res) => {
  res.send("Hello from Backend 🚀");
});

app.get("/api/message", (req, res) => {
  res.json({ message: "Data from backend API ✅" });
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
