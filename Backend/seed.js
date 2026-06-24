// backend/seed.js
const mongoose = require('mongoose');
const Product = require('./models/Product');

mongoose.connect('mongodb://127.0.0.1:27017/anonDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const products = [
  {
    name: "Black Hoodie",
    description: "Comfortable cotton hoodie",
    price: 999,
    category: "Clothing",
    size: ["M", "L"],
    image: "https://via.placeholder.com/200x250.png?text=Hoodie",
    isOffer: true
  },
  {
    name: "Sneakers",
    description: "Trendy unisex sneakers",
    price: 1499,
    category: "Footwear",
    size: ["8", "9"],
    image: "https://via.placeholder.com/200x250.png?text=Sneakers",
    isOffer: false
  }
];

Product.insertMany(products).then(() => {
  console.log("Data inserted");
  mongoose.connection.close();
});
