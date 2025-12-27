const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const productRoutes = require("./routes/productRoutes");
const reviewRoutes = require("./routes/reviewRoutes");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/Images", express.static("Images"));


//  Improved MongoDB Connection Handling
mongoose
  .connect("mongodb://localhost:27017/perfume-shop")
  .then(() => console.log(" MongoDB connected"))
  .catch((err) => {
    console.error(" MongoDB connection error:", err);
    process.exit(1); // Exit if MongoDB connection fails
  });

// Basic API Status Route
app.get("/", (req, res) => {
  res.send("Welcome to the Perfume Shop API!");
});

// Use specific prefixes to avoid route conflicts
app.use("/api/products", productRoutes);
app.use("/api/reviews", reviewRoutes);

//  Handle 404 errors for undefined routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(` Server running on port ${PORT}`));
