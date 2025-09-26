const express = require('express');
const cors = require('cors');
require('./connection');

const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');


const app = express();
app.use(express.json());
app.use(cors());

// Routes
app.use('/', userRoutes);
app.use('/', productRoutes);
app.use('/', cartRoutes);
app.use('/', orderRoutes);

const PORT = 3004;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
