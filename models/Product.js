const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    shortDescription: String,
    price: { type: Number, required: true },
    discountPrice: Number,
    category: { type: String, required: true },
    stock: { type: Number, required: true },
    occasion: String,
    image: String,
    newArrival: { type: Boolean, default: false },
    bestSeller: { type: Boolean, default: false },
    status: { type: String, default: "Active" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);