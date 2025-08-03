const express = require('express');
const router = express.Router();

const orders = [];

router.post('/', (req, res) => {
  const order = { id: orders.length + 1, ...req.body };
  orders.push(order);
  res.json({ message: 'Order placed', order });
});

router.get('/:id', (req, res) => {
  const order = orders.find(o => o.id == req.params.id);
  if (order) res.json(order);
  else res.status(404).json({ error: 'Order not found' });
});

module.exports = router;