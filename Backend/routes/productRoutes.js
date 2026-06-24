// routes/productRoutes.js
const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

router.get('/all', async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

router.get('/offers', async (req, res) => {
  const offers = await Product.find({ isOffer: true });
  res.json(offers);
});

router.get('/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.json(product);
});

module.exports = router;
