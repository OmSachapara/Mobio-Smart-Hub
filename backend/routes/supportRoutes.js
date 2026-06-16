const express = require('express');
const router = express.Router();
const {
  createTicket,
  getMyTickets,
  getAllTickets,
  updateTicketStatus,
  deleteTicket,
} = require('../controllers/supportController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, createTicket);

router.route('/my')
  .get(protect, getMyTickets);

router.route('/admin')
  .get(protect, admin, getAllTickets);

router.route('/:id')
  .delete(protect, deleteTicket);

router.route('/:id/status')
  .put(protect, admin, updateTicketStatus);

module.exports = router;
