const mongoose = require('mongoose');

mongoose.connect("mongodb+srv://rifanabatool:1234@rifana.o8hnmv9.mongodb.net/ecommerceDB?retryWrites=true&w=majority")
  .then(() => console.log('MongoDB connected!'))
  .catch(err => console.log('MongoDB connection error:', err));
