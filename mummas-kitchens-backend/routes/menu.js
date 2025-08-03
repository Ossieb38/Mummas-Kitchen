const express = require('express');
const router = express.Router();
const menu = [
  { id: 1, name: 'Chicken Biryani', price: 12 },
  { id: 2, name: 'Paneer Butter Masala', price: 10 },
  { id: 3, name: 'Tandoori Roti (2 pcs)', price: 3 }
];

router.get('/', (req, res) => {
  res.json(menu);
});

module.exports = router;