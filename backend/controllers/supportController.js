const SupportTicket = require('../models/supportTicketModel');

// @desc    Create new support ticket
// @route   POST /api/support
// @access  Private
const createTicket = async (req, res) => {
  console.log(`📩 [Support] Processing new ticket from user: ${req.user?._id}`);
  const { category, subject, description, priority, orderId, productName } = req.body;
  
  if (!category || !subject || !description) {
    console.warn('⚠️ [Support] Missing required fields in ticket request');
    return res.status(400).json({ message: 'Category, subject, and description are required' });
  }

  const ticket = new SupportTicket({
    user: req.user._id,
    category,
    subject,
    description,
    priority,
    orderId,
    productName,
  });

  const createdTicket = await ticket.save();
  console.log(`✅ [Support] Ticket created successfully: ${createdTicket._id}`);
  res.status(201).json(createdTicket);
};

// @desc    Get logged in user tickets
// @route   GET /api/support/my
// @access  Private
const getMyTickets = async (req, res) => {
  const tickets = await SupportTicket.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(tickets);
};

// @desc    Get all tickets (Admin only)
// @route   GET /api/support/admin
// @access  Private/Admin
const getAllTickets = async (req, res) => {
  const tickets = await SupportTicket.find({})
    .populate('user', 'id name email')
    .sort({ createdAt: -1 });
  res.json(tickets);
};

// @desc    Update ticket status (Admin only)
// @route   PUT /api/support/:id/status
// @access  Private/Admin
const updateTicketStatus = async (req, res) => {
  const ticket = await SupportTicket.findById(req.params.id);

  if (ticket) {
    ticket.status = req.body.status || ticket.status;
    ticket.adminNotes = req.body.adminNotes || ticket.adminNotes;

    const updatedTicket = await ticket.save();
    res.json(updatedTicket);
  } else {
    res.status(404);
    throw new Error('Ticket not found');
  }
};

// @desc    Delete support ticket
// @route   DELETE /api/support/:id
// @access  Private
const deleteTicket = async (req, res) => {
  const ticket = await SupportTicket.findById(req.params.id);

  if (!ticket) {
    return res.status(404).json({ message: 'Ticket not found' });
  }

  // Check ownership (ignore if admin)
  if (ticket.user.toString() !== req.user._id.toString() && !req.user.isAdmin) {
    return res.status(401).json({ message: 'Not authorized to delete this ticket' });
  }

  await ticket.deleteOne();
  console.log(`🗑️ [Support] Ticket deleted: ${req.params.id}`);
  res.json({ message: 'Ticket removed' });
};

module.exports = {
  createTicket,
  getMyTickets,
  getAllTickets,
  updateTicketStatus,
  deleteTicket,
};
