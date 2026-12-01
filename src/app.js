require("dotenv").config();

const express = require("express");
const emailRoutes = require("./routes/emailRoutes");

const app = express();

app.use(express.json());

app.use("/api/email", emailRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "AI Email Template Generator API is running."
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
