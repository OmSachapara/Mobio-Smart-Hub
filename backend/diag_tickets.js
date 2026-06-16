const mongoose = require('mongoose');
const dotenv = require('dotenv');
const SupportTicket = require('./models/supportTicketModel');

dotenv.config();

const checkTickets = async () => {
  try {
    const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mobile-verse';
    console.log('Connecting to:', uri);
    await mongoose.connect(uri);
    console.log('Connected to MongoDB');

    const tickets = await SupportTicket.find({});
    console.log(`Total Tickets Found: ${tickets.length}`);
    
    const returnTickets = tickets.filter(t => t.category === 'Returns & Refunds');
    console.log(`Return Tickets Found: ${returnTickets.length}`);
    
    if (returnTickets.length > 0) {
      console.log('Details of latest return ticket:');
      console.log(JSON.stringify(returnTickets[0], null, 2));
    }

    await mongoose.disconnect();
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
};

checkTickets();
