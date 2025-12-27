const mongoose = require("mongoose");
const Product = require("../models/product"); // Import Product model

const mongoURI = "mongodb://localhost:27017/perfume-shop";

// Sample product data
const products = [
  {
    name: "COCO MADEMOISELLE",
    description: "A classic floral fragrance with notes of jasmine and rose.",
    price: 1000,
    image: "/Images/PerfumeImg1.png",
  },
  {
    name: "MISS DIOR",
    description: "A fresh and spicy fragrance with bergamot and amberwood.",
    price: 1150,
    image: "/Images/perfume2.png",
  },
  {
    name: "HUGO BOSS",
    description: "A floral scent with jasmine, tuberose, and Rangoon creeper.",
    price: 1130,
    image: "/Images/perfume3.png",
  },
  {
    name: "ALIEN EXTRAINTENSE",
    description: "A woody and fresh fragrance with mint, vanilla, and tonka bean.",
    price: 1500,
    image: "/Images/perfume4.png",
  },
  {
    name: "DIOR SAUVAGE",
    description: "A warm and sweet scent with coffee, vanilla, and white flowers.",
    price: 160,
    image: "/Images/perfume5.png",
  },
];

// Function to seed data
const seedDB = async () => {
  try {
    await mongoose.connect(mongoURI);
    console.log(" MongoDB Connected...");

    await Product.deleteMany({}); // Clear existing data
    console.log(" Existing products deleted");

    await Product.insertMany(products); // Insert new data
    console.log(" Products added successfully!");
  } catch (error) {
    console.error(" Error seeding database:", error);
  } finally {
    mongoose.connection.close(); // Close DB connection in all cases
    console.log(" MongoDB connection closed");
  }
};

// Run the seed function
seedDB();
