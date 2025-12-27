const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Product description is required"],
    },
    price: {
      type: Number,
      required: [true, "Product price is required"],
      min: [0, "Price must be a positive number"],
    },
    image: {
      type: String,
      required: true,
      default: "https://via.placeholder.com/150", // Default placeholder image
    },
  },
  { timestamps: true } //  Adds createdAt & updatedAt automatically
);

const Product = mongoose.model("Product", productSchema);

module.exports = Product;
