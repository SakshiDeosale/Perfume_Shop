const express = require("express");
const Product = require("../models/product");
const asyncHandler = require("express-async-handler"); //  Handles async errors automatically
const mongoose = require("mongoose");

const router = express.Router();

//  Get all products
router.get(
  "/",
  asyncHandler(async (req, res) => {
    const products = await Product.find();
    res.status(200).json(products);
  })
);

//  Get a single product by ID
router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const { id } = req.params;

    // Validate MongoDB ObjectId before querying
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid product ID format" });
    }

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);
  })
);

module.exports = router;
