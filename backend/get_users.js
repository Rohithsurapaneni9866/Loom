const mongoose = require('mongoose');
const User = require('./models/User'); 

mongoose.connect('mongodb://127.0.0.1:27017/loom')
  .then(async () => {
    console.log('Connected to DB');
    const users = await User.find({}, 'name email role phone password');
    console.log('--- USER LIST ---');
    users.forEach(u => {
      console.log(`Role: ${u.role} | Name: ${u.name} | Email: ${u.email} | Phone: ${u.phone} | PasswordHash: ${u.password ? 'Stored (Hashed)' : 'Missing'}`);
    });
    console.log('-----------------');
    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
