// models/Product.js
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  category: String,
  size: [String],
  image: String,
  isOffer: Boolean // To separate home page offers
});

module.exports = mongoose.model('Product', productSchema);
