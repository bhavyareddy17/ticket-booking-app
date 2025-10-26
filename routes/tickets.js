const express = require('express');
const router = express.Router();

// Dummy data
let tickets = [
  { id: 1, name: 'Concert A', available: 10 },
  { id: 2, name: 'Movie B', available: 5 },
  { id: 3, name: 'Theatre C', available: 0 }
];

// Get all tickets
router.get('/tickets', (req, res) => {
  res.json(tickets);
});

// Book a ticket
router.post('/book', (req, res) => {
  const { id } = req.body;
  const ticket = tickets.find(t => t.id === id);

  if (!ticket) return res.status(404).json({ message: 'Ticket not found' });
  if (ticket.available <= 0) return res.status(400).json({ message: 'Sold out' });

  ticket.available -= 1;
  res.json({ message: 'Booking successful', ticket });
});

module.exports = router;
